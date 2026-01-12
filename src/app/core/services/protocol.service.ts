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
  private commandQueue: Array<{
    resolve: (value: any) => void;
    reject: (error: any) => void;
    args: any[];
  }> = [];
  private isFlushing = false;

  constructor(private hid: HidDeviceService) { }

  async initialize(profile: number = 0): Promise<void> {
    await this.hid.connect();
    await this.runManufacturerReadSequence(profile);
  }

  async loadProfile(profile: number): Promise<void> {
    this.packets = []; // Clear previous packets
    await this.runManufacturerReadSequence(profile);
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

  /* ---------------- COMMAND QUEUE ---------------- */
  
  /**
   * Adds a timeout/delay to the command queue
   */
  async timeout(ms: number): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      this.commandQueue.push({
        resolve,
        reject,
        args: ['timeout', ms]
      });
      
      if (!this.isFlushing) {
        this.flushQueue();
      }
    });
  }

  /**
   * Sends a command and waits for response (queued)
   */
  private async queuedSendAndRead(command: number, data: number[] = []): Promise<Uint8Array> {
    return new Promise((resolve, reject) => {
      this.commandQueue.push({
        resolve,
        reject,
        args: ['sendread', command, data]
      });
      
      if (!this.isFlushing) {
        this.flushQueue();
      }
    });
  }

  /**
   * Sends a command without waiting for response (queued)
   */
  private async queuedSend(command: number, data: number[] = []): Promise<void> {
    return new Promise((resolve, reject) => {
      this.commandQueue.push({
        resolve,
        reject,
        args: ['send', command, data]
      });
      
      if (!this.isFlushing) {
        this.flushQueue();
      }
    });
  }

  /**
   * Process the command queue sequentially
   */
  private async flushQueue(): Promise<void> {
    if (this.isFlushing) {
      return;
    }

    this.isFlushing = true;

    while (this.commandQueue.length > 0) {
      const cmd = this.commandQueue.shift()!;
      const [mode, ...params] = cmd.args;

      try {
        if (mode === 'timeout') {
          await new Promise(resolve => setTimeout(resolve, params[0]));
          cmd.resolve(undefined);
        } else if (mode === 'send') {
          const [command, data] = params;
          await this.executeSend(command, data);
          cmd.resolve(undefined);
        } else if (mode === 'sendread') {
          const [command, data] = params;
          const response = await this.executeSendAndRead(command, data);
          cmd.resolve(response);
        }
      } catch (error) {
        cmd.reject(error);
      }
    }

    this.isFlushing = false;
  }

  /**
   * Execute send without reading response
   */
  private async executeSend(command: number, data: number[]): Promise<void> {
    const packet = this.hid.buildPacket([command, ...data]);
    this.recordOut(1, packet);
    await this.hid.send(packet);
  }

  /**
   * Execute send and read response
   */
  private async executeSendAndRead(command: number, data: number[]): Promise<Uint8Array> {
    const packet = this.hid.buildPacket([command, ...data]);
    this.recordOut(1, packet);
    await this.hid.send(packet);
    const response = await this.hid.read();
    
    // Check if timeout occurred (empty response)
    if (response.length === 0) {
      throw new Error(`Read timeout - device did not respond to command 0x${command.toString(16)}`);
    }
    
    this.recordIn(2, response);
    return response;
  }

  /* ---------------- READ ---------------- */
  private async runManufacturerReadSequence(profile: number = 0): Promise<void> {
    // 1. Begin session
    await this.sendCmd([0x06, 0x05, 0x00, 0x00]);

    // 2. Read global config / profiles
    await this.sendCmd([0x06, 0x0a, 0x00, 0x00]);
    await this.readResponse();

    // 3. Read keymap blocks for specific profile
    for (let offset = 0; offset < 0x500; offset += 0x38) {
      await this.sendCmd([0x06, 0x08, 0x3a, offset & 0xff, offset >> 8, 0x00, profile]);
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

  /* ---------------- PROTOCOL COMMANDS ---------------- */

  /**
   * Get key layout bytes from device
   */
  async getKeyLayoutBytes(data: number[]): Promise<Uint8Array> {
    return await this.queuedSendAndRead(0x06, data);
  }

  /**
   * Set key macro bytes on device
   */
  async setKeyMacroBytes(data: number[]): Promise<void> {
    await this.queuedSendAndRead(0x06, data);
  }

  /**
   * Get RGB bytes from device
   */
  async getKeyRGBBytes(data: number[]): Promise<Uint8Array> {
    return await this.queuedSendAndRead(0x06, data);
  }

  /**
   * Set RGB bytes on device
   */
  async setKeyRGBBytes(data: number[]): Promise<void> {
    await this.queuedSendAndRead(0x06, data);
  }

  /**
   * Get macro bytes from device
   */
  async getMacroBytes(data: number[]): Promise<Uint8Array> {
    return await this.queuedSendAndRead(0x06, data);
  }

  /**
   * Get device data (general command)
   */
  async getDeviceData(command: number, data: number[] = []): Promise<Uint8Array> {
    return await this.queuedSendAndRead(command, data);
  }

  /**
   * Send device data (general command)
   */
  async sendDeviceData(command: number, data: number[] = []): Promise<Uint8Array> {
    return await this.queuedSendAndRead(command, data);
  }

  /**
   * Restore factory settings
   */
  async restoreFactorySettings(): Promise<void> {
    await this.queuedSendAndRead(0x06, [15, 255]);
  }

  /**
   * Enter IAP mode for firmware updates
   */
  async goToIAP(): Promise<{ isSuccess: boolean; data: Uint8Array }> {
    const response = await this.queuedSendAndRead(90, [160]);
    return {
      isSuccess: response[2] === 255,
      data: response
    };
  }

  /* ---------------- WRITE ---------------- */

  async setKeyMapping(k: KeyMapping) {
    await this.queuedSendAndRead(0x06, [
      0x10, 0x07,
      k.keyIndex,
      k.type === 'keyboard' ? 0x20 : 0x30,
      k.usage & 0xff,
      k.usage >> 8,
      k.modifier
    ]);
  }

  async setLightingMode(mode: LightingConfig['mode']) {
    const map = { off: 0, static: 1, breath: 2, custom: 5 };
    await this.queuedSendAndRead(0x06, [0x16, map[mode]]);
  }

  async setKeyRgb(keyIndex: number, r: number, g: number, b: number) {
    await this.queuedSendAndRead(0x06, [0x14, keyIndex, 0x00, 0x00, r, g, b]);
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
        const byteOffset = (d[2] ?? 0) | ((d[3] ?? 0) << 8);
        const entries: number[] = [];
        for (let i = 8; i + 1 < d.length; i += 2) {
          entries.push(d[i] | (d[i + 1] << 8));
        }
        const ev: KeymapChunkEvent = {
          command: cmd,
          raw: d,
          type: 'keymap-chunk',
          offset: byteOffset,  // Keep byte offset for reference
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
   * @param packet - The raw HID packet data
   * @param byteOffset - The byte offset from the device response (will be divided by 2 to get key index)
   */
  parseKeymapPacket(packet: Uint8Array, byteOffset: number) {
    const keys: {
      index: number;
      code: DeviceKeyCode;
      label: string;
    }[] = [];

    let ptr = 8; // first key entry starts at byte 8
    let keyIndex = byteOffset / 2; // Convert byte offset to key index (each key is 2 bytes)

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
