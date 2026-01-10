/**
 * WebHID API Wrapper
 * Provides a wrapper around the WebHID API for device communication
 */

import { HID_FILTER } from './03-device-enums.js';

// Internal caches
let inputReportCache = {};  // Stores incoming reports by device address
let reportCallbacks = {};   // Stores callbacks waiting for reports by device address

/**
 * Creates a promise wrapper that races between callback and timeout
 * @param {Function} callbackFn - Function that takes a callback
 * @returns {Function} Function that returns a Promise
 */
const createPromiseWithTimeout = (callbackFn) => () =>
  Promise.race([
    new Promise((resolve, reject) => {
      callbackFn((error, result) => {
        if (error) reject(error);
        else resolve(result);
      });
    }),
    new Promise((resolve) => {
      setTimeout(() => {
        resolve([]);
      }, 200);
    }),
  ]);

/**
 * Filters devices to only return HID devices with the correct usage page/usage
 * @param {Array} devices - Array of HIDDevice objects
 * @returns {Array} Filtered array of devices
 */
const filterValidDevices = (devices) =>
  devices.filter((device) => {
    return device.collections?.some(
      (collection) =>
        (collection.usage === 2 && collection.usagePage === 65280) ||
        (collection.usage === 0 && collection.usagePage === 1) ||
        (collection.usage === 1 && collection.usagePage === 65280)
    );
  });

/**
 * Generates a unique address/ID for a device
 * @returns {string} Unique ID
 */
const generateDeviceAddress = () =>
  (self.crypto && self.crypto.randomUUID && self.crypto.randomUUID()) ||
  "path:".concat(Math.random());

/**
 * Creates a device info object and caches it
 * @param {HIDDevice} device - The HIDDevice object
 * @returns {Object} Device info object
 */
const createDeviceInfo = (device) => {
  const address = device._address || generateDeviceAddress();
  device._address = address;
  
  const deviceInfo = {
    _device: device,
    usage: 2,
    usagePage: HID_FILTER.USAGE_PAGE,
    interface: 1,
    vendorId: device.vendorId ?? -1,
    productId: device.productId ?? -1,
    address: address,
    productName: device.productName,
  };
  
  return (WebHIDManager._cache[address] = deviceInfo);
};

/**
 * WebHID Manager
 * Manages device enumeration and selection
 */
export const WebHIDManager = {
  _cache: {},

  /**
   * Requests device access from the user
   * Shows device picker dialog with supported devices
   * @returns {Promise<HIDDevice>} Selected device
   */
  requestDevice: async () => {
    const devices = await navigator.hid.requestDevice({
      filters: [
        // Vendor ID 13998 (0x36AE) - Various product IDs
        { vendorId: 13998, productId: 61697, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13998, productId: 61696, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13998, productId: 61552, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13998, productId: 61545, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13998, productId: 61489, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13998, productId: 61505, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13998, productId: 61506, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13998, productId: 61507, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13998, productId: 61521, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13998, productId: 61473, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13998, productId: 61476, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        
        // Vendor ID 1155 (0x0483) - STMicroelectronics
        { vendorId: 1155, productId: 16, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        
        // Other vendors
        { vendorId: 28029, productId: 56572, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 26813, productId: 56572, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 28035, productId: 56453, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        
        // Vendor ID 2070-2073 (0x0816-0x0819)
        { vendorId: 2071, productId: 53642, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 2072, productId: 53642, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 2073, productId: 53642, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        
        // More 0x0816 vendor devices
        { vendorId: 2070, productId: 9325, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 2070, productId: 9326, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 2070, productId: 9327, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 2070, productId: 9328, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 2070, productId: 9329, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 2070, productId: 9330, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 2070, productId: 9331, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 2070, productId: 9332, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 2070, productId: 9333, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 2070, productId: 9334, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 2070, productId: 9335, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 2070, productId: 9336, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 2070, productId: 9337, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        
        // Apple devices (Vendor ID 1452 = 0x05AC)
        { vendorId: 1452, productId: 541, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 1452, productId: 591, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 1452, productId: 592, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 1452, productId: 542, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        
        // Additional devices
        { vendorId: 13742, productId: 592, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13742, productId: 593, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13742, productId: 594, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13742, productId: 595, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13742, productId: 596, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13742, productId: 597, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13742, productId: 598, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13742, productId: 599, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        { vendorId: 13742, productId: 600, usagePage: HID_FILTER.USAGE_PAGE, usage: HID_FILTER.USAGE },
        
        // Special case - keyboard usage page
        { productId: 9, vendorId: 21862, usage: 0, usagePage: 1 },
      ],
    });
    
    devices.forEach(createDeviceInfo);
    return devices[0];
  },

  /**
   * Gets filtered list of already-granted devices
   * @returns {Promise<Array>} Array of filtered devices
   */
  getFilteredDevices: async () => {
    try {
      return filterValidDevices(await navigator.hid.getDevices());
    } catch (error) {
      return [];
    }
  },

  /**
   * Gets devices, optionally requesting access
   * @param {boolean} forceRequest - Whether to force device picker
   * @returns {Promise<Array>} Array of device info objects
   */
  devices: async function (forceRequest = false) {
    let devices = await WebHIDManager.getFilteredDevices();
    
    if (devices.length === 0 || forceRequest) {
      try {
        await WebHIDManager.requestDevice();
      } catch (error) {
        return [];
      }
      devices = await WebHIDManager.getFilteredDevices();
    }
    
    return devices.map(createDeviceInfo);
  },
};

/**
 * HID Device Wrapper Class
 * Wraps a HIDDevice for easier communication
 */
export class HIDDeviceWrapper {
  constructor(deviceAddress) {
    this.interface = -1;
    this.vendorId = -1;
    this.productId = -1;
    this.productName = "";
    this.address = "";
    this.openPromise = Promise.resolve();
    this.readP = createPromiseWithTimeout((callback) => this.read(callback));

    // Demo mode
    if (deviceAddress === "demo") {
      this.vendorId = 26813;
      this.productId = 56572;
      this.productName = "Test";
      return;
    }

    // Real device
    this._hidDevice = WebHIDManager._cache[deviceAddress];
    if (this._hidDevice) {
      this.vendorId = this._hidDevice.vendorId;
      this.productId = this._hidDevice.productId;
      this.address = this._hidDevice.address;
      this.interface = this._hidDevice.interface;
      this.productName = this._hidDevice.productName;
      
      inputReportCache[this.address] = inputReportCache[this.address] || [];
      reportCallbacks[this.address] = reportCallbacks[this.address] || [];
      
      if (!this._hidDevice._device.opened) {
        this.open();
      }
    }
  }

  /**
   * Opens the HID device
   */
  async open() {
    if (this._hidDevice && !this._hidDevice._device.opened) {
      this.openPromise = this._hidDevice._device.open();
      this.setupListeners();
      await this.openPromise;
    }
    return Promise.resolve();
  }

  /**
   * Adds custom input report listeners
   */
  addListeners(callback) {
    if (this._hidDevice) {
      this._hidDevice._device.oninputreport = callback;
    }
  }

  /**
   * Sets up the default input report listener
   */
  setupListeners() {
    if (this._hidDevice) {
      this._hidDevice._device.addEventListener("inputreport", (event) => {
        const data = new Uint8Array(event.data.buffer);
        
        // If there are pending callbacks, call the first one
        if (reportCallbacks[this.address].length > 0) {
          reportCallbacks[this.address].shift()(data);
        } else {
          // Otherwise cache the report
          inputReportCache[this.address].push({
            currTime: Date.now(),
            message: data,
          });
        }
      });
    }
  }

  /**
   * Reads data from the device (async)
   * @param {Function} callback - Callback(error, data)
   */
  read(callback) {
    reportCallbacks[this.address] = [];
    
    // Check if we have cached data
    if (inputReportCache[this.address].length > 0) {
      const report = inputReportCache[this.address].shift();
      callback(undefined, report?.message);
    } else {
      // Wait for next report
      reportCallbacks[this.address].push((data) => callback(undefined, data));
    }
  }

  /**
   * Discards old cached reports
   * @param {number} timestamp - Discard reports older than this time
   */
  fastForwardGlobalBuffer(timestamp) {
    let count = inputReportCache[this.address].length;
    while (count) {
      count--;
      if (inputReportCache[this.address][0].currTime < timestamp) {
        inputReportCache[this.address].shift();
      } else {
        break;
      }
    }
  }

  /**
   * Writes data to the device
   * @param {Array|Uint8Array} data - Data to write (65 bytes, first byte is report ID)
   */
  async write(data) {
    await this.openPromise;
    
    // Remove first byte (report ID) for sendReport
    const reportData = new Uint8Array(data.slice(1));
    
    reportCallbacks[this.address] = [];
    this.fastForwardGlobalBuffer(Date.now());
    
    await this._hidDevice?._device.sendReport(0, reportData);
  }
}

/**
 * Creates a new HID device wrapper
 * @param {string} address - Device address
 * @returns {HIDDeviceWrapper}
 */
export const createHIDDevice = (address) => new HIDDeviceWrapper(address);
