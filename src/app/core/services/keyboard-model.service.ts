import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { mapCodeToLogical, mapLogicalToLabel } from '../mappings/vendor-key-mapping';
import { DEVICE_KEY_LABELS } from '../models/device-key-labels';
import { DeviceKeyCode } from '../models/device-key.enum';
import { DeviceInfoEvent, DeviceState, HidPacket, KeyMapping } from '../types/protocol.types';
import { HidDeviceService } from './hid-device.service';
import { ProtocolService } from './protocol.service';

@Injectable({ providedIn: 'root' })
export class KeyboardModelService {
  private state$ = new BehaviorSubject<DeviceState | null>(null);
  private keyMap = new Map<number, { code: DeviceKeyCode; label: string }>();
  private deviceInfo: DeviceInfoEvent | null = null;
  private currentProfile: number = 0;
  private profileCount: number = 6;

  constructor(private protocol: ProtocolService, private hid: HidDeviceService) { }

  isConnected(): boolean {
    return this.hid.isConnected();
  }

  hasData(): boolean {
    return this.keyMap.size > 0;
  }

  getState() {
    return this.state$.asObservable();
  }

  async connect(profile: number = 0) {
    this.currentProfile = profile;
    const state = await this.protocol.initialize(profile);
    await this.buildModelFromCapturedPackets(this.protocol.getCapturedPackets());
    
    // Get device config to determine actual profile count and current profile
    try {
      const config = await this.getKeyboardConfig();
      this.profileCount = config.profileCnt;
      this.currentProfile = config.profile;
    } catch (error) {
      console.warn('Could not read device config for profile info');
    }
  }

  async switchProfile(profile: number) {
    if (profile < 0 || profile >= this.profileCount) {
      throw new Error(`Invalid profile ${profile}. Must be 0-${this.profileCount - 1}`);
    }
    
    this.currentProfile = profile;
    await this.protocol.loadProfile(profile);
    await this.buildModelFromCapturedPackets(this.protocol.getCapturedPackets());
  }

  getCurrentProfile(): number {
    return this.currentProfile;
  }

  getProfileCount(): number {
    return this.profileCount;
  }

  async setActiveProfile(profile: number) {
    await this.setCurrentProfile(profile);
    await this.switchProfile(profile);
  }

  /**
   * Build model from HID service capture using the protocol decoder.
   */
  async buildModelFromCapturedPackets(packets: HidPacket[]): Promise<void> {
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
        const parsed = this.protocol.parseKeymapPacket(chunk.raw as Uint8Array, offset);
        for (const e of parsed) {
          const enumLabel = DEVICE_KEY_LABELS[e.code as DeviceKeyCode];
          this.keyMap.set(e.index, { code: e.code, label: enumLabel ?? e.label });
        }
      }
    }

    console.log('✅ Device data fully loaded:', this.keyMap.size, 'keys');
  }

  /**
   * Return UI-ready key layout with display labels for the current profile.
   */
  getKeyLayout() {
    return Array.from(this.keyMap.entries())
      .sort(([a], [b]) => a - b)
      .map(([index, value]) => {
        const code = value.code as number;
        const enumLabel = value.label;
        const logical = mapCodeToLogical(code) ?? null;
        const vendorLabel = logical ? (mapLogicalToLabel(logical) ?? null) : null;
        const displayLabel = vendorLabel ?? enumLabel ?? `Unknown (0x${code.toString(16).padStart(2, '0')})`;
        
        return {
          index,
          code,
          enumLabel,
          logical,
          vendorLabel,
          displayLabel
        };
      });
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

  /* ---------------- ADVANCED OPERATIONS (from KeyboardController) ---------------- */

  /**
   * Get full keyboard configuration/status
   */
  async getKeyboardConfig(): Promise<{
    version: number;
    pid: number;
    firmware: number;
    workMode: number;
    linkStatus: number;
    battery: number;
    charge: number;
    profileCnt: number;
    profile: number;
    layerCnt: number;
    layer: number;
    autoSleepTime: number;
    serialNumStr: string;
  }> {
    const response = await this.protocol.getDeviceData(6, [5]);
    
    const version = response[2];
    const data = response.slice(5, 43);
    
    const bytesToUint16 = (bytes: Uint8Array) => bytes[0] | (bytes[1] << 8);
    const autoSleep = version >= 16 ? bytesToUint16(data.slice(14, 16)) : 0;
    
    const serialBytes = version >= 40 ? response.slice(21, 43) : new Uint8Array([0]);
    const serialNum = Array.from(serialBytes)
      .map((byte) => byte !== 0 ? String.fromCharCode(byte) : null)
      .filter(c => c !== null)
      .join('');

    return {
      version: bytesToUint16(data.slice(0, 2)),
      pid: bytesToUint16(data.slice(2, 4)),
      firmware: bytesToUint16(data.slice(4, 6)),
      workMode: data[6],
      linkStatus: data[7],
      battery: data[8],
      charge: data[9],
      profileCnt: data[10],
      profile: data[11],
      layerCnt: data[12],
      layer: data[13],
      autoSleepTime: autoSleep,
      serialNumStr: serialNum,
    };
  }

  /**
   * Set current profile
   */
  async setCurrentProfile(profileIndex: number): Promise<void> {
    await this.protocol.sendDeviceData(6, [251, profileIndex]);
  }

  /**
   * Set auto sleep time (in seconds)
   */
  async setAutoSleepTime(seconds: number): Promise<void> {
    const bytes = [seconds & 0xFF, seconds >> 8];
    await this.protocol.sendDeviceData(6, [252, 2, 0, 0, bytes[0], bytes[1]]);
  }

  /**
   * Get macro data from device (4096 bytes)
   */
  async getMacroData(): Promise<Uint8Array> {
    const uint16ToBytes = (value: number) => [value & 0xFF, value >> 8];
    const requests: Promise<Uint8Array>[] = [];
    
    for (let offset = 0; offset < 4096; offset += 56) {
      const length = Math.min(4096 - offset, 56);
      requests.push(
        this.protocol.getDeviceData(6, [12, length, ...uint16ToBytes(offset)])
      );
    }
    
    const responses = await Promise.all(requests);
    const allData = responses.flatMap(response => Array.from(response.slice(8)));
    return new Uint8Array(allData.slice(0, 4096));
  }

  /**
   * Set macro data on device
   */
  async setMacroData(data: Uint8Array): Promise<void> {
    const uint16ToBytes = (value: number) => [value & 0xFF, value >> 8];
    const totalLength = data.length;
    
    for (let offset = 0; offset < totalLength; offset += 59) {
      const chunkEnd = Math.min(offset + 59, totalLength);
      const chunk = Array.from(data.slice(offset, chunkEnd));
      await this.protocol.sendDeviceData(6, [
        13, // Command: set macro
        chunk.length,
        ...uint16ToBytes(offset),
        ...chunk
      ]);
    }
  }

  /**
   * Reset macro data to factory defaults
   */
  async resetMacroData(): Promise<void> {
    await this.protocol.sendDeviceData(6, [15, 4]);
  }

  /**
   * Get lighting configuration
   */
  async getLightConfig(): Promise<{
    type: number;
    mode: number;
    brightness: number;
    speed: number;
    direction: number;
    color: number;
    singleColorIndex: number;
    h: number;
    s: number;
    v: number;
  }> {
    const response = await this.protocol.sendDeviceData(6, [10]);
    const data = response.slice(5, 16);
    
    return {
      type: data[0],
      mode: data[2],
      brightness: data[3],
      speed: data[4],
      direction: data[5],
      color: data[6],
      singleColorIndex: data[7],
      h: Math.floor((360 * data[8]) / 255),
      s: Math.floor((100 * data[9]) / 255),
      v: Math.floor((100 * data[10]) / 255),
    };
  }

  /**
   * Set light effect configuration
   */
  async setLightEffectConfig(mode: number): Promise<void> {
    const tempResponse = await this.protocol.sendDeviceData(6, [22, 0, 0, 0, 1, 0, mode]);
    const data = Array.from(tempResponse.slice(5, 16));
    data[2] = mode;
    
    await this.protocol.sendDeviceData(6, [11, data.length, 0, 0, ...data]);
  }

  /**
   * Set full lighting configuration
   */
  async setLightConfig(config: {
    type: number;
    mode: number;
    brightness: number;
    speed: number;
    direction: number;
    color: number;
    h: number;
    s: number;
    v: number;
  }): Promise<void> {
    const packet = [
      config.type,
      0,
      config.mode,
      config.brightness,
      config.speed,
      config.direction,
      config.color,
      0,
      config.h,
      config.s,
      config.v,
    ];
    
    if (config.mode === 0) {
      packet[6] = 0;
    }
    
    await this.protocol.sendDeviceData(6, [11, packet.length, 0, 0, ...packet]);
  }

  /**
   * Restore all settings to factory defaults
   */
  async restoreFactorySettings(): Promise<void> {
    await this.protocol.restoreFactorySettings();
  }

  /* ---------------- BATCH OPERATIONS (from JS KeyboardController) ---------------- */

  /**
   * Get keys with RGB data in a single batch operation (more efficient than separate calls)
   * @param keyCount - Number of keys to read
   * @param profile - Profile number
   */
  async getKeysWithRgb(keyCount: number, profile: number = 0): Promise<Array<{
    index: number;
    type: number;
    code1: number;
    code2: number;
    code3: number;
    color: string;
  }>> {
    // Read key mappings
    const keyData = new Uint8Array(1024);
    let totalBytes = keyCount * 4;
    let chunkCount = Math.ceil(totalBytes / 56);
    let offset = 0;
    
    for (let i = 0; i < chunkCount; i++) {
      const packet = [8, 58, (56 * i) & 0xFF, ((56 * i) >> 8) & 0xFF, 0, profile];
      
      try {
        const response = await this.protocol.getKeyLayoutBytes(packet);
        const bytesToCopy = Math.min(56, totalBytes - offset);
        
        for (let j = 0; j < bytesToCopy; j++) {
          if (response[j + 8] !== undefined) {
            keyData[offset + j] = response[j + 8];
          }
        }
      } catch (error) {
        console.error('Error reading key data chunk', i, error);
      }
      
      offset += 56;
    }
    
    // Read RGB data
    const rgbData = new Uint8Array(1024);
    totalBytes = keyCount * 3;
    chunkCount = Math.ceil(totalBytes / 56);
    offset = 0;
    
    for (let i = 0; i < chunkCount; i++) {
      const packet = [19, 58, (56 * i) & 0xFF, ((56 * i) >> 8) & 0xFF];
      
      try {
        const response = await this.protocol.getKeyRGBBytes(packet);
        const bytesToCopy = Math.min(56, totalBytes - offset);
        
        for (let j = 0; j < bytesToCopy; j++) {
          if (response[j + 8] !== undefined) {
            rgbData[offset + j] = response[j + 8];
          }
        }
      } catch (error) {
        console.error('Error reading RGB chunk', i, error);
      }
      
      offset += 56;
    }
    
    // Combine into result array
    const results = [];
    for (let i = 0; i < keyCount; i++) {
      const r = rgbData[i * 3 + 0];
      const g = rgbData[i * 3 + 1];
      const b = rgbData[i * 3 + 2];
      const color = '#' + 
        r.toString(16).padStart(2, '0') + 
        g.toString(16).padStart(2, '0') + 
        b.toString(16).padStart(2, '0');
      
      results.push({
        index: i,
        type: keyData[i * 4 + 0],
        code1: keyData[i * 4 + 1],
        code2: keyData[i * 4 + 2],
        code3: keyData[i * 4 + 3],
        color
      });
    }
    
    return results;
  }

  /**
   * Set multiple keys with RGB data efficiently (batched writes)
   */
  async setKeysWithRgb(
    keys: Array<{ index: number; type: number; code1: number; code2: number; code3: number }>,
    colors: Array<{ index: number; r: number; g: number; b: number }>,
    profile: number = 0
  ): Promise<void> {
    // Write key mappings
    const keyCount = keys.length;
    const totalBytes = keyCount * 4;
    const chunkCount = Math.ceil(totalBytes / 56);
    const buffer = new Uint8Array(1024);
    
    // Pack key data
    for (let i = 0; i < keyCount; i++) {
      buffer[i * 4 + 0] = keys[i].type;
      buffer[i * 4 + 1] = keys[i].code1;
      buffer[i * 4 + 2] = keys[i].code2;
      buffer[i * 4 + 3] = keys[i].code3;
    }
    
    let offset = 0;
    for (let i = 0; i < chunkCount; i++) {
      const packet = [9, 59, (56 * i) & 0xFF, ((56 * i) >> 8) & 0xFF, 0, profile];
      
      // Adjust length for last packet
      if (i === chunkCount - 1 && totalBytes % 56 > 0) {
        packet[1] = (totalBytes % 56) + 3;
      }
      
      const bytesToCopy = Math.min(56, totalBytes - offset);
      const data = Array.from(buffer.slice(offset, offset + bytesToCopy));
      
      await this.protocol.setKeyMacroBytes([...packet, 0, ...data]);
      offset += 56;
    }
    
    // Write RGB data
    const rgbBuffer = new Uint8Array(1024);
    const rgbBytes = colors.length * 3;
    const rgbChunkCount = Math.ceil(rgbBytes / 56);
    
    for (let i = 0; i < colors.length; i++) {
      rgbBuffer[i * 3 + 0] = colors[i].r;
      rgbBuffer[i * 3 + 1] = colors[i].g;
      rgbBuffer[i * 3 + 2] = colors[i].b;
    }
    
    offset = 0;
    for (let i = 0; i < rgbChunkCount; i++) {
      const packet = [18, 59, (56 * i) & 0xFF, ((56 * i) >> 8) & 0xFF];
      
      if (i === rgbChunkCount - 1 && rgbBytes % 56 > 0) {
        packet[1] = (rgbBytes % 56) + 3;
      }
      
      const bytesToCopy = Math.min(56, rgbBytes - offset);
      const data = Array.from(rgbBuffer.slice(offset, offset + bytesToCopy));
      
      await this.protocol.setKeyRGBBytes([...packet, 0, 0, 0, ...data]);
      offset += 56;
    }
  }
}
