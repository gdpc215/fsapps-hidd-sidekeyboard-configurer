import { Injectable } from '@angular/core';
import { DEVICE_KEY_LABELS } from '../models/device-key-labels';
import { DeviceKeyCode } from '../models/device-key.enum';
import {
  DeviceInfoEvent,
  DeviceState,
  HidPacket,
  KeymapChunkEvent,
  KeyMapping,
  LightingConfig,
  ProtocolEvent,
  RGB,
  UnknownEvent
} from '../types/protocol.types';
import { HidDeviceService } from './hid-device.service';

@Injectable({ providedIn: 'root' })
export class ProtocolService {
  private packets: HidPacket[] = [];

  constructor(private hid: HidDeviceService) { }

  async initialize(): Promise<void> {
    await this.hid.connect();
    await this.runManufacturerReadSequence();
  }

  private recordIn(reportId: number, data: Uint8Array) {
    this.packets.push({ direction: 'IN', reportId, data, timestamp: Date.now() });
  }

  private recordOut(reportId: number, data: Uint8Array) {
    this.packets.push({ direction: 'OUT', reportId, data, timestamp: Date.now() });
  }

  getCapturedPackets(): HidPacket[] {
    return this.packets;
  }

  /* ---------------- READ ---------------- */
  private async runManufacturerReadSequence(): Promise<void> {
    // 1. Begin session
    await this.sendCmd([0x06, 0x05, 0x00, 0x00]);

    // 2. Read global config / profiles
    await this.sendCmd([0x06, 0x0a, 0x00, 0x00]);
    await this.readResponse();

    // 3. Read keymap blocks
    for (let offset = 0; offset < 0x500; offset += 0x38) {
      await this.sendCmd([0x06, 0x08, 0x3a, offset & 0xff, offset >> 8]);
      await this.readResponse();
    }

    // 4. Read lighting blocks
    for (let offset = 0; offset < 0x300; offset += 0x38) {
      await this.sendCmd([0x06, 0x13, 0x3a, offset & 0xff, offset >> 8]);
      await this.readResponse();
    }

    // 5. Read indexed config blocks
    for (let offset = 0; offset < 0x800; offset += 0x38) {
      await this.sendCmd([0x06, 0x0c, 0x38, offset & 0xff, offset >> 8]);
      await this.readResponse();
    }

    console.log('=== READ SEQUENCE COMPLETE ===');
  }

  private async readResponse(): Promise<void> {
    const first = await this.hid.read();

    this.recordIn(2, first);
    // Echo / ACK frame (does NOT start with 0xaa)
    if (first[0] !== 0xaa) {
      const second = await this.hid.read();
      this.recordIn(2, second);
      // second is guaranteed data
    }
    // else: first packet was already data
  }

  private parseState(packets: Uint8Array[]): DeviceState {
    const keys: KeyMapping[] = [];
    const rgb: RGB[] = [];
    let lighting: LightingConfig = { mode: 'off', rgb: [] };

    packets.forEach((p, index) => {
      switch (p[1]) {
        case 0x0c:
          this.parseKeyBlock(p, index, keys);
          break;
        case 0x13:
          lighting.mode = this.parseLightingMode(p);
          break;
        case 0x14:
          this.parseRgb(p, rgb);
          break;
      }
    });

    lighting.rgb = rgb;

    return {
      activeProfile: 0,
      keys,
      lighting
    };
  }

  private parseKeyBlock(p: Uint8Array, block: number, out: KeyMapping[]) {
    const base = block * 4;
    for (let i = 0; i < 4; i++) {
      const off = 6 + i * 4;
      out.push({
        keyIndex: base + i,
        type: p[off] === 0x20 ? 'keyboard' : 'media',
        usage: p[off + 1] | (p[off + 2] << 8),
        modifier: p[off + 3]
      });
    }
  }

  private parseLightingMode(p: Uint8Array): LightingConfig['mode'] {
    switch (p[2]) {
      case 0x00: return 'off';
      case 0x01: return 'static';
      case 0x02: return 'breath';
      case 0x05: return 'custom';
      default: return 'off';
    }
  }

  private parseRgb(p: Uint8Array, out: RGB[]) {
    out.push({
      keyIndex: p[3],
      r: p[4],
      g: p[5],
      b: p[6]
    });
  }

  /* ---------------- WRITE ---------------- */

  async setKeyMapping(k: KeyMapping) {
    await this.sendCmd([
      0x06, 0x10, 0x07,
      k.keyIndex,
      k.type === 'keyboard' ? 0x20 : 0x30,
      k.usage & 0xff,
      k.usage >> 8,
      k.modifier
    ]);
  }

  async setLightingMode(mode: LightingConfig['mode']) {
    const map = { off: 0, static: 1, breath: 2, custom: 5 };
    await this.sendCmd([0x06, 0x16, map[mode]]);
  }

  async setKeyRgb(keyIndex: number, r: number, g: number, b: number) {
    await this.sendCmd([0x06, 0x14, keyIndex, 0x00, 0x00, r, g, b]);
  }

  private async sendCmd(bytes: number[]) {
    const packet = this.hid.buildPacket(bytes);
    this.recordOut(1, packet);
    await this.hid.send(packet);
  }

  /* ---------------- DECODE ---------------- */
  /**
   * Pure decoder: translate a raw HidPacket into a ProtocolEvent (no side-effects).
   * Returns null for non-IN packets or non-decodable data.
   */
  decodePacket(packet: HidPacket): ProtocolEvent | null {
    if (packet.direction !== 'IN') return null;
    const d = packet.data;
    if (!d || d.length === 0) return null;
    if (d[0] !== 0xaa) return null; // only decode device responses

    const cmd = d[1];

    switch (cmd) {
      case 0x0a: {
        const vendorId = (d[2] ?? 0) | ((d[3] ?? 0) << 8);
        const productId = (d[4] ?? 0) | ((d[5] ?? 0) << 8);
        const ev: DeviceInfoEvent = {
          command: cmd,
          raw: d,
          type: 'device-info',
          vendorId,
          productId
        };
        return ev;
      }

      case 0x07: {
        const offset = (d[2] ?? 0) | ((d[3] ?? 0) << 8);
        const entries: number[] = [];
        for (let i = 8; i + 1 < d.length; i += 2) {
          entries.push(d[i] | (d[i + 1] << 8));
        }
        const ev: KeymapChunkEvent = {
          command: cmd,
          raw: d,
          type: 'keymap-chunk',
          offset,
          entries
        };
        return ev;
      }

      default: {
        const ev: UnknownEvent = { command: cmd, raw: d, type: 'unknown' } as any;
        return ev;
      }
    }
  }

  /**
   * Parse a raw keymap packet into typed key entries (index, code, label).
   * This is the translation boundary where raw bytes become domain data.
   */
  parseKeymapPacket(packet: Uint8Array, baseIndex: number) {
    const keys: {
      index: number;
      code: DeviceKeyCode;
      label: string;
    }[] = [];

    let ptr = 8; // first key entry
    let keyIndex = baseIndex;

    while (ptr + 1 < packet.length) {
      const code = packet[ptr] | (packet[ptr + 1] << 8);

      if (code !== 0x0000) {
        const keyCode = code as DeviceKeyCode;

        keys.push({
          index: keyIndex,
          code: keyCode,
          label: DEVICE_KEY_LABELS[keyCode] ?? `Unknown (0x${code.toString(16)})`
        });
      }

      ptr += 2;
      keyIndex++;
    }

    return keys;
  }

}
