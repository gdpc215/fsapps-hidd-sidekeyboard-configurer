/**
 * Device Protocol Handler
 * Handles low-level communication protocol with HID devices
 */

import { createHIDDevice } from './04-webhid-wrapper.js';

// Cache of device instances by address
let deviceInstances = {};
// Command queue state by address
let commandQueues = {};

/**
 * Protocol Communication Class
 * Manages command queuing and device communication
 */
export class DeviceProtocol {
  constructor(deviceAddress) {
    this.test = false;
    this.address = deviceAddress;

    if (deviceAddress === "demo") {
      this.test = true;
      deviceInstances[deviceAddress] = {
        hid: createHIDDevice(deviceAddress),
      };
    } else if (!deviceInstances[deviceAddress]) {
      const hidDevice = createHIDDevice(deviceAddress);
      deviceInstances[deviceAddress] = {
        hid: hidDevice,
      };
    }
  }

  /**
   * Refreshes the device instance
   */
  refresh(address) {
    this.address = address;
    deviceInstances[address] = {
      hid: createHIDDevice(address),
    };
  }

  /**
   * Gets the command queue wrapper for this device
   */
  get commandQueueWrapper() {
    if (!commandQueues[this.address]) {
      commandQueues[this.address] = {
        isFlushing: false,
        commandQueue: [],
      };
    }
    return commandQueues[this.address];
  }

  /**
   * Adds a timeout/delay to the command queue
   * @param {number} ms - Milliseconds to wait
   */
  async timeout(ms) {
    return new Promise((resolve, reject) => {
      this.commandQueueWrapper.commandQueue.push({
        res: resolve,
        rej: reject,
        args: () =>
          new Promise((innerResolve) =>
            setTimeout(() => {
              innerResolve();
              resolve(undefined);
            }, ms)
          ),
      });
      
      if (!this.commandQueueWrapper.isFlushing) {
        this.flushQueue();
      }
    });
  }

  /**
   * Gets key layout bytes from device
   * @param {Array} data - Request data
   */
  async getKeyLayoutBytes(data) {
    return await this.getDeviceData(6, data);
  }

  /**
   * Sets key macro bytes on device
   * @param {Array} data - Macro data
   */
  async setKeyMacroBytes(data) {
    await this.sendDeviceData(6, data);
  }

  /**
   * Gets RGB bytes from device
   * @param {Array} data - Request data
   */
  async getKeyRGBBytes(data) {
    return await this.getDeviceData(6, data);
  }

  /**
   * Sets RGB bytes on device
   * @param {Array} data - RGB data
   */
  async setKeyRGBBytes(data) {
    await this.sendDeviceData(6, data);
  }

  /**
   * Gets macro bytes from device
   * @param {Array} data - Request data
   */
  async getMacroBytes(data) {
    return await this.getDeviceData(6, data);
  }

  /**
   * Restores factory settings
   */
  async restoreFactorySettings() {
    await this.sendDeviceData(6, [15, 255]);
  }

  /**
   * Enters IAP (In-Application Programming) mode
   * Used for firmware updates
   */
  async goToIAP() {
    const response = await this.getDeviceData(90, [160]);
    const result = {
      isSuccess: false,
      data: response,
    };
    
    if (response[2] === 255) {
      result.isSuccess = true;
    }
    
    return result;
  }

  /**
   * Sends data to device without expecting a response
   * @param {number} command - Command ID
   * @param {Array} data - Data to send
   */
  async sendDeviceData(command, data = []) {
    return new Promise((resolve, reject) => {
      this.commandQueueWrapper.commandQueue.push({
        res: resolve,
        rej: reject,
        args: ["get", command, data],
      });
      
      if (!this.commandQueueWrapper.isFlushing) {
        this.flushQueue();
      }
    });
  }

  /**
   * Sends data to device (alternative method)
   * @param {number} command - Command ID
   * @param {Array} data - Data to send
   */
  async sendData(command, data = []) {
    return new Promise((resolve, reject) => {
      this.commandQueueWrapper.commandQueue.push({
        res: resolve,
        rej: reject,
        args: ["send", command, data],
      });
      
      if (!this.commandQueueWrapper.isFlushing) {
        this.flushQueue();
      }
    });
  }

  /**
   * Gets data from device
   * @param {number} command - Command ID
   * @param {Array} data - Request data
   */
  async getDeviceData(command, data = []) {
    return new Promise((resolve, reject) => {
      this.commandQueueWrapper.commandQueue.push({
        res: resolve,
        rej: reject,
        args: ["get", command, data],
      });
      
      if (!this.commandQueueWrapper.isFlushing) {
        this.flushQueue();
      }
    });
  }

  /**
   * Processes the command queue sequentially
   */
  async flushQueue() {
    if (this.commandQueueWrapper.isFlushing === true) {
      return;
    }

    this.commandQueueWrapper.isFlushing = true;

    while (this.commandQueueWrapper.commandQueue.length !== 0) {
      const { res, rej, args } = this.commandQueueWrapper.commandQueue.shift();

      if (typeof args === "function") {
        // Execute function-based command (e.g., timeout)
        await args();
        res();
      } else {
        try {
          if (args[0] === "send") {
            const result = await this.webhid_send_command(...args);
            res(result);
          } else {
            const result = await this.webhid_write_command(...args);
            res(result);
          }
        } catch (error) {
          rej(error);
        }
      }
    }

    this.commandQueueWrapper.isFlushing = false;
  }

  /**
   * Gets the HID device instance
   */
  getHID() {
    return this.address ? deviceInstances[this.address].hid : null;
  }

  /**
   * Reads data from the HID device
   */
  async webhid_read_command() {
    return this.getHID().readP();
  }

  /**
   * Sends a command without waiting for response
   * @param {string} mode - "send" or "get"
   * @param {number} command - Command byte
   * @param {Array} data - Data bytes
   */
  async webhid_send_command(mode, command, data = []) {
    const packet = [0, command, ...data];
    const buffer = Array(65).fill(0);
    
    packet.forEach((byte, index) => {
      buffer[index] = byte;
    });
    
    await this.getHID().write(buffer);
    return "";
  }

  /**
   * Sends a command and waits for response
   * @param {string} mode - "send" or "get"
   * @param {number} command - Command byte
   * @param {Array} data - Data bytes
   */
  async webhid_write_command(mode, command, data = []) {
    const packet = [0, command, ...data];
    const buffer = Array(65).fill(0);
    
    packet.forEach((byte, index) => {
      buffer[index] = byte;
    });
    
    await this.getHID().write(buffer);
    const response = await this.webhid_read_command();
    return Array.from(response);
  }
}
