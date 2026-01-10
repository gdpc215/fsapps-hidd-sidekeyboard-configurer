/**
 * Keyboard Controller Class
 * High-level API for controlling keyboard devices
 */

import { WebHIDManager } from './04-webhid-wrapper.js';
import { bytesToUint16, hexToRgb, rgbToHex, uint16ToBytes } from './05-utilities.js';
import { DeviceProtocol } from './06-device-protocol.js';

/**
 * Creates and initializes a keyboard controller
 * @returns {Promise<KeyboardController>} Initialized controller
 */
export const initializeKeyboard = async () => {
  const devices = await WebHIDManager.devices();
  if (devices.length > 0) {
    return new KeyboardController(new DeviceProtocol(devices[0].address));
  }
};

/**
 * KeyboardController Class
 * Main class for interacting with keyboard devices
 */
export class KeyboardController {
  constructor(protocol) {
    this.vendorId = 0;
    this.productId = 0;
    this.productName = "Test Keyboard";
    this.listeners = [];
    this.api = protocol;

    const hid = this.api.getHID();
    this.vendorId = hid.vendorId;
    this.productId = hid.productId;
    this.productName = hid.productName;

    this.addListeners();
  }

  /**
   * Adds event listeners for device reports
   */
  addListeners() {
    this.api.getHID().addListeners((event) => {
      const data = Array.from(new Uint8Array(event.data.buffer));
      
      // Light effect report (starts with 0xAA 0xFA)
      if (data[0] === 0xAA && data[1] === 0xFA) {
        const lightListener = this.listeners.find((l) => l.name === "light");
        if (lightListener) {
          lightListener.fn(data);
        }
      }
    });
  }

  /**
   * Gets the keyboard layout configuration
   * @returns {Promise<Object>} Layout configuration
   */
  async getKeyboardLayout() {
    const vendorHex = this.vendorId.toString(16).padStart(4, '0');
    const productHex = this.productId.toString(16).padStart(4, '0');
    const path = `./${vendorHex}_${productHex}.json`;
    
    // This would normally load from the device mappings
    // For now, return a promise that would load the layout
    return await import(path);
  }

  /**
   * Sets the current profile
   * @param {number} profileIndex - Profile number (0-based)
   */
  async setCurrentProfile(profileIndex) {
    await this.api.sendDeviceData(6, [251, profileIndex]);
  }

  /**
   * Sets auto sleep time
   * @param {number} seconds - Sleep time in seconds
   */
  async setAutoSleepTime(seconds) {
    const bytes = uint16ToBytes(seconds);
    const packet = [252, 2, 0, 0, bytes[0], bytes[1]];
    await this.api.sendDeviceData(6, packet);
  }

  /**
   * Gets keyboard configuration/status
   * @returns {Promise<Object>} Configuration object
   */
  async getKeyboardConfig() {
    const response = await this.api.getDeviceData(6, [5]);
    
    const version = response[2];
    const data = response.slice(5, 43);
    
    const autoSleep = version >= 16 ? bytesToUint16([data[14], data[15]]) : 0;
    
    const serialBytes = version >= 40 ? response.slice(21, 43) : [0];
    const serialNum = serialBytes
      .map((byte) => byte !== 0 ? String.fromCharCode(byte) : null)
      .filter(c => c !== null)
      .join('');

    return {
      version: bytesToUint16([data[0], data[1]]),
      pid: bytesToUint16([data[2], data[3]]),
      firmware: bytesToUint16([data[4], data[5]]),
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
   * Gets all key information data
   * @returns {Promise<Array>} Raw key data
   */
  async getKeyInfosData() {
    const requests = [];
    
    // Read in 56-byte chunks up to 576 bytes
    for (let offset = 0; offset < 576; offset += 56) {
      requests.push(
        this.api.getDeviceData(6, [7, 56, ...uint16ToBytes(offset)])
      );
    }
    
    const responses = await Promise.all(requests);
    return responses.flatMap((response) => response.slice(8));
  }

  /**
   * Gets current key information for specific profile
   * @param {Array} keys - Key array to populate
   * @param {number} profile - Profile number
   * @returns {Promise<Array>} Updated key array
   */
  async getCurKeyInfosData(keys, profile) {
    const buffer = Array(1024).fill(0);
    const keyCount = keys.length;
    const totalBytes = keyCount * 4;
    const chunkCount = Math.ceil(totalBytes / 56);
    
    let offset = 0;
    
    for (let i = 0; i < chunkCount; i++) {
      const packet = Array(63).fill(0);
      packet[0] = 8;  // Command: get key info
      packet[1] = 58; // Length
      packet[2] = (56 * i) & 0xFF;
      packet[3] = ((56 * i) >> 8) & 0xFF;
      packet[5] = profile;
      
      try {
        const response = await this.api.getKeyLayoutBytes(packet);
        const bytesToCopy = Math.min(56, totalBytes - offset);
        
        for (let j = 0; j < bytesToCopy; j++) {
          if (response[j + 8] !== undefined) {
            buffer[offset + j] = response[j + 8];
          }
        }
      } catch (error) {
        // Continue on error
      }
      
      offset += 56;
    }
    
    // Parse buffer into keys
    for (let i = 0; i < keyCount; i++) {
      keys[i].new_type = buffer[i * 4 + 0];
      keys[i].new_code1 = buffer[i * 4 + 1];
      keys[i].new_code2 = buffer[i * 4 + 2];
      keys[i].new_code3 = buffer[i * 4 + 3];
      keys[i].new_name = "";
    }
    
    return [...keys];
  }

  /**
   * Gets key information including RGB colors
   * @param {Array} keys - Key array to populate
   * @param {number} profile - Profile number
   * @returns {Promise<Array>} Updated key array with colors
   */
  async getKeyInfos(keys, profile) {
    // First get key mappings
    const keyData = Array(1024).fill(0);
    const keyCount = keys.length;
    let totalBytes = keyCount * 4;
    let chunkCount = Math.ceil(totalBytes / 56);
    let offset = 0;
    
    for (let i = 0; i < chunkCount; i++) {
      const packet = Array(63).fill(0);
      packet[0] = 8;
      packet[1] = 58;
      packet[2] = (56 * i) & 0xFF;
      packet[3] = ((56 * i) >> 8) & 0xFF;
      packet[5] = profile;
      
      try {
        const response = await this.api.getKeyLayoutBytes(packet);
        const bytesToCopy = Math.min(56, totalBytes - offset);
        
        for (let j = 0; j < bytesToCopy; j++) {
          if (response[j + 8] !== undefined) {
            keyData[offset + j] = response[j + 8];
          }
        }
      } catch (error) {}
      
      offset += 56;
    }
    
    // Now get RGB data
    const rgbData = Array(1024).fill(0);
    totalBytes = keyCount * 3;
    chunkCount = Math.ceil(totalBytes / 56);
    offset = 0;
    
    for (let i = 0; i < chunkCount; i++) {
      const packet = Array(63).fill(0);
      packet[0] = 19; // Command: get RGB
      packet[1] = 58;
      packet[2] = (56 * i) & 0xFF;
      packet[3] = ((56 * i) >> 8) & 0xFF;
      
      try {
        const response = await this.api.getKeyRGBBytes(packet);
        const bytesToCopy = Math.min(56, totalBytes - offset);
        
        for (let j = 0; j < bytesToCopy; j++) {
          if (response[j + 8] !== undefined) {
            rgbData[offset + j] = response[j + 8];
          }
        }
      } catch (error) {}
      
      offset += 56;
    }
    
    // Combine data into keys
    for (let i = 0; i < keyCount; i++) {
      keys[i].new_type = keyData[i * 4 + 0];
      keys[i].new_code1 = keyData[i * 4 + 1];
      keys[i].new_code2 = keyData[i * 4 + 2];
      keys[i].new_code3 = keyData[i * 4 + 3];
      keys[i].new_name = "";
      
      const r = rgbData[i * 3 + 0];
      const g = rgbData[i * 3 + 1];
      const b = rgbData[i * 3 + 2];
      keys[i].color = rgbToHex(r, g, b);
    }
    
    return [...keys];
  }

  /**
   * Sets key information
   * @param {Array} keys - Array of key data
   * @param {number} profile - Profile number
   * @param {number} singleKeyIndex - Optional: update only one key
   */
  async setKeyInfos(keys, profile, singleKeyIndex = undefined) {
    if (singleKeyIndex !== undefined) {
      await this.setKeyInfo(keys[singleKeyIndex], singleKeyIndex, profile);
      return;
    }
    
    const keyCount = keys.length;
    if (keyCount <= 0) return;
    
    const totalBytes = keyCount * 4;
    const chunkCount = Math.ceil(totalBytes / 56);
    const buffer = Array(1024).fill(0);
    
    // Pack key data into buffer
    for (let i = 0; i < keyCount; i++) {
      buffer[i * 4 + 0] = keys[i].new_type;
      buffer[i * 4 + 1] = keys[i].new_code1;
      buffer[i * 4 + 2] = keys[i].new_code2;
      buffer[i * 4 + 3] = keys[i].new_code3;
    }
    
    let offset = 0;
    
    for (let i = 0; i < chunkCount; i++) {
      const packet = Array(63).fill(0);
      packet[0] = 9;  // Command: set key layout
      packet[1] = 59; // Base length
      packet[2] = (56 * i) & 0xFF;
      packet[3] = ((56 * i) >> 8) & 0xFF;
      packet[5] = profile;
      
      // Adjust length for last packet
      if (i === chunkCount - 1 && totalBytes % 56 > 0) {
        packet[1] = (totalBytes % 56) + 3;
      }
      
      const bytesToCopy = Math.min(56, totalBytes - offset);
      for (let j = 0; j < bytesToCopy; j++) {
        packet[j + 7] = buffer[offset + j];
      }
      
      await this.api.setKeyMacroBytes(packet);
      offset += 56;
    }
  }

  /**
   * Sets a single key's information
   * @param {Object} key - Key object
   * @param {number} keyIndex - Key index
   * @param {number} profile - Profile number
   */
  async setKeyInfo(key, keyIndex, profile) {
    const packet = Array(63).fill(0);
    packet[0] = 16; // Command: set single key
    packet[1] = 7;
    packet[2] = (keyIndex * 4) & 0xFF;
    packet[3] = ((keyIndex * 4) >> 8) & 0xFF;
    packet[5] = profile;
    packet[7] = key.new_type;
    packet[8] = key.new_code1;
    packet[9] = key.new_code2;
    packet[10] = key.new_code3;
    
    await this.api.setKeyMacroBytes(packet);
  }

  /**
   * Sets RGB colors for multiple keys
   * @param {Array} keys - Array of key objects with color property
   */
  async setKeyColorsInfos(keys) {
    const keyCount = keys.length;
    if (keyCount <= 0) return;
    
    const totalBytes = keyCount * 3;
    const chunkCount = Math.ceil(totalBytes / 56);
    const buffer = Array(1024).fill(0);
    
    // Pack RGB data
    for (let i = 0; i < keyCount; i++) {
      const rgb = hexToRgb(keys[i].color);
      buffer[i * 3 + 0] = rgb.r;
      buffer[i * 3 + 1] = rgb.g;
      buffer[i * 3 + 2] = rgb.b;
    }
    
    let offset = 0;
    
    for (let i = 0; i < chunkCount; i++) {
      const packet = Array(63).fill(0);
      packet[0] = 18; // Command: set RGB
      packet[1] = 59;
      packet[2] = (56 * i) & 0xFF;
      packet[3] = ((56 * i) >> 8) & 0xFF;
      
      if (i === chunkCount - 1 && totalBytes % 56 > 0) {
        packet[1] = (totalBytes % 56) + 3;
      }
      
      const bytesToCopy = Math.min(56, totalBytes - offset);
      for (let j = 0; j < bytesToCopy; j++) {
        packet[j + 7] = buffer[offset + j];
      }
      
      await this.api.setKeyRGBBytes(packet);
      offset += 56;
    }
  }

  /**
   * Sets RGB color for a single key
   * @param {Object} key - Key object with color and key_index
   */
  async setKeyColorInfo(key) {
    const rgb = hexToRgb(key.color);
    const packet = Array(63).fill(0);
    
    packet[0] = 20; // Command: set single RGB
    packet[1] = 3;
    packet[2] = (key.key_index * 3) & 0xFF;
    packet[3] = ((key.key_index * 3) >> 8) & 0xFF;
    packet[7] = rgb.r;
    packet[8] = rgb.g;
    packet[9] = rgb.b;
    
    await this.api.setKeyRGBBytes(packet);
  }

  /**
   * Gets macro data from device
   * @returns {Promise<Array>} Macro data (4096 bytes)
   */
  async getMacroData() {
    const requests = [];
    
    for (let offset = 0; offset < 4096; offset += 56) {
      const length = Math.min(4096 - offset, 56);
      requests.push(
        this.api.getDeviceData(6, [12, length, ...uint16ToBytes(offset)])
      );
    }
    
    const responses = await Promise.all(requests);
    return responses
      .flatMap((response) => response.slice(8))
      .slice(0, 4096);
  }

  /**
   * Sets macro data on device
   * @param {Array} data - Macro data
   */
  async setMacroData(data) {
    const totalLength = data.length;
    
    for (let offset = 0; offset < totalLength; offset += 59) {
      const chunk = data.slice(offset, Math.min(offset + 59, totalLength));
      await this.api.sendDeviceData(6, [
        13, // Command: set macro
        chunk.length,
        ...uint16ToBytes(offset),
        ...chunk
      ]);
    }
  }

  /**
   * Resets macro data to factory defaults
   */
  async resetMacroData() {
    await this.api.sendDeviceData(6, [15, 4]);
  }

  /**
   * Gets light/RGB configuration
   * @returns {Promise<Object>} Light configuration
   */
  async getLightConfig() {
    const response = await this.api.sendDeviceData(6, [10]);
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
   * Sets light effect configuration
   * @param {number} mode - Effect mode
   * @returns {Promise<Object>} Updated configuration
   */
  async setLightEffectConfig(mode) {
    const tempResponse = await this.api.sendDeviceData(6, [22, 0, 0, 0, 1, 0, mode]);
    const data = tempResponse.slice(5, 16);
    data[2] = mode;
    
    await this.api.sendDeviceData(6, [11, data.length, 0, 0, ...data]);
    
    return {
      type: data[0],
      mode: mode,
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
   * Sets light configuration
   * @param {Object} config - Light configuration object
   */
  async setLightConfig(config) {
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
    
    await this.api.sendDeviceData(6, [11, packet.length, 0, 0, ...packet]);
  }

  /**
   * Starts firmware update process
   */
  async startUpdate() {
    await this.api.sendDeviceData(85, [255, 0, 0]);
  }

  /**
   * Starts firmware update for Artery MCU
   */
  async startUpdateForArtery() {
    await this.api.sendDeviceData(90, [160]);
  }

  /**
   * Connects to bootloader
   */
  async connectBootLoader() {
    return await this.api.sendDeviceData(85, [255, 1, 0]);
  }

  /**
   * Starts writing ROM/firmware
   * @param {number} address - Start address
   * @param {number} length - Data length
   */
  async startWriteRom(address, length) {
    const lengthBytes = uint16ToBytes(length);
    const addressBytes = uint16ToBytes(address);
    
    return await this.api.sendDeviceData(85, [
      255,
      2,
      4,
      addressBytes[1],
      addressBytes[0],
      lengthBytes[1],
      lengthBytes[0],
    ]);
  }

  /**
   * Writes firmware data
   * @param {Array} data - Firmware data chunk
   */
  async updateRom(data) {
    const reportId = data.shift() || 0;
    return await this.api.sendData(reportId, [...data]);
  }

  /**
   * Checks ROM/firmware integrity
   */
  async checkRom() {
    await this.api.sendDeviceData(85, [255, 4, 0]);
  }

  /**
   * Ends firmware update process
   */
  async endUpdate() {
    await this.api.sendDeviceData(85, [255, 5, 1, 1]);
  }

  /**
   * Restores all settings to factory defaults
   */
  async restoreFactorySettings() {
    await this.api.restoreFactorySettings();
  }
}
