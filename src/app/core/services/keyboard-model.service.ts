import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { mapCodeToLogical, mapLogicalToLabel } from '../mappings/vendor-key-mapping';
import { DEVICE_KEY_LABELS } from '../models/device-key-labels';
import { DeviceKeyCode } from '../models/device-key.enum';
import { DeviceInfoEvent, DeviceKey, DeviceState, HidPacket, KeyMapping } from '../types/protocol.types';
import { HidDeviceService } from './hid-device.service';
import { ProtocolService } from './protocol.service';

@Injectable({ providedIn: 'root' })
export class KeyboardModelService {
  private state$ = new BehaviorSubject<DeviceState | null>(null);
  private keys: DeviceKey[] = [];
  private actualKeyContents: any[] = [];

  private keymap: number[] = [];
  private keyMap = new Map<number, { code: DeviceKeyCode; label: string }>();
  private deviceInfo: DeviceInfoEvent | null = null;

  constructor(private protocol: ProtocolService, private hid: HidDeviceService) { }

  getState() {
    return this.state$.asObservable();
  }

  async connect() {
    const state = await this.protocol.initialize();
    this.buildModelFromCapturedPackets(this.protocol.getCapturedPackets());
  }

  /**
   * Build model from HID service capture using the protocol decoder.
   */
  async buildModelFromCapturedPackets(packets: HidPacket[]): Promise<void> {
    this.keymap = [];
    this.deviceInfo = null;

    for (const p of packets) {
      const ev = this.protocol.decodePacket(p);
      if (!ev) continue;

      if ((ev as any).type === 'device-info') {
        this.deviceInfo = ev as DeviceInfoEvent;
      }

      if ((ev as any).type === 'keymap-chunk') {
        const chunk = ev as any;
        const offset = chunk.offset || 0;
        // Use protocol-level parser to translate raw bytes -> domain entries (index/code/label)
        const parsed = this.protocol.parseKeymapPacket(chunk.raw as Uint8Array, offset);
        for (const e of parsed) {
          this.keymap[e.index] = e.code as any;
          const enumLabel = DEVICE_KEY_LABELS[e.code as DeviceKeyCode];
          this.keyMap.set(e.index, { code: e.code, label: enumLabel ?? e.label });
        }
      }
    }

    // reconstruct DeviceKey[] for convenience from aggregated keyMap
    this.keys = [];
    const missingCodes = new Set<number>();
    const indices = Array.from(this.keyMap.keys()).sort((a, b) => a - b);
    for (const i of indices) {
      const entry = this.keyMap.get(i)!;
      const enumLabel = DEVICE_KEY_LABELS[entry.code as DeviceKeyCode];
      const key: DeviceKey = { index: i, code: entry.code as any, label: enumLabel ?? entry.label };
      // try to add logical mapping as well (vendor mapping layer)
      // const logical = mapCodeToLogical(key.code as number);
      // if (logical) {
      //   key.key = logical;
      //   const vendorLabel = mapLogicalToLabel(logical);
      //   if (vendorLabel) key.label = vendorLabel;
      // } else {
      //   missingCodes.add(key.code as number);
      // }
      this.keys.push(key);
    }

    if (missingCodes.size) {
      console.warn('Missing vendor keycode mappings for codes:', Array.from(missingCodes).map(c => '0x' + c.toString(16)));
    }

    console.log(this.keys);
  }

  getKeys(): DeviceKey[] {
    return this.keys;
  }

  /**
   * Handle a single raw keymap packet (used for real-time aggregation).
   */
  handleKeymapPacket(packet: Uint8Array) {
    const offset = packet[3] | (packet[4] << 8);
    const keys = this.protocol.parseKeymapPacket(packet, offset);
    for (const key of keys) {
      this.keyMap.set(key.index, { code: key.code, label: key.label });
      this.keymap[key.index] = key.code as any;
    }
  }

  /**
   * Return UI-ready, sorted key layout array.
   */
  getKeyLayout() {
    return Array.from(this.keyMap.entries())
      .sort(([a], [b]) => a - b)
      .map(([index, value]) => ({ index, code: value.code, label: value.label }));
  }

  /**
   * Build the "actual contents" array: manufacturer-preferred labels.
   * This differs from `getKeyLayout()` which reflects packet entries (alleged keycodes).
   * Here we prefer vendor-provided labels (from mapping layer) and include
   * extra diagnostic fields to help reconcile mismatches.
   * 
   * Note: Manufacturer uses specific packet indices for physical buttons:
   * - Buttons 0-9 (left cluster): packet indices 1, 3, 5, 7, 9, 11, 13, 15, 17, 19
   * - Buttons 10-15 (right cluster around knobs): packet indices 72, 74, 76, 78, 80, 82
   */
  getActualKeyContents() {
    // Map physical button IDs to their packet indices (from actual device data)
    const physicalToPacketIndex = [
      59, 61, 63, 65, 67,   // buttons 0-4 (top row left)
      69, 71, 73, 75, 77,   // buttons 5-9 (bottom row left)
      14399, 14401, 14403,           // buttons 10-12 (top row right)
      14405, 14407, 14409            // buttons 13-15 (bottom row right)
    ];

    this.actualKeyContents = physicalToPacketIndex.map((packetIndex, physicalIndex) => {
      const entry = this.keyMap.get(packetIndex);
      if (!entry) {
        return {
          index: physicalIndex,
          packetIndex,
          rawCode: 0,
          enumLabel: null,
          logical: null,
          vendorLabel: null,
          displayLabel: `Not mapped`
        };
      }
      
      const code = entry.code as number;
      const enumLabel = DEVICE_KEY_LABELS[entry.code as DeviceKeyCode];
      const logical = mapCodeToLogical(code as number) ?? null;
      const vendorLabel = logical ? (mapLogicalToLabel(logical) ?? null) : null;
      const displayLabel = vendorLabel ?? enumLabel ?? entry.label ?? `Unknown (0x${code.toString(16)})`;
      
      return {
        index: physicalIndex,        // Physical button index (0-15)
        packetIndex,                 // Original packet index
        rawCode: code,
        enumLabel,
        logical,
        vendorLabel,
        displayLabel
      };
    });

    return this.actualKeyContents;
  }


  getKeyMapping(keyId: number): KeyMapping | null {
    const state = this.state$.value;
    if (!state) return null;
    return state.keys[keyId] || null;
  }

  async remapKey(mapping: KeyMapping) {
    await this.protocol.setKeyMapping(mapping);
    const s = this.state$.value!;
    s.keys[mapping.keyIndex] = mapping;
    this.state$.next({ ...s });
  }

  async setLightingMode(mode: any) {
    await this.protocol.setLightingMode(mode);
    const s = this.state$.value!;
    s.lighting.mode = mode;
    this.state$.next({ ...s });
  }

  async setKeyColor(index: number, r: number, g: number, b: number) {
    await this.protocol.setKeyRgb(index, r, g, b);
    const s = this.state$.value!;
    s.lighting.rgb[index] = { keyIndex: index, r, g, b };
    this.state$.next({ ...s });
  }
}
