/**
 * HID Device Monitor - WebHID device connection monitoring
 * Extracted from decompilationMain.js (class a2)
 * 
 * Monitors WebHID device connection and disconnection events
 */

(function() {
  'use strict';

  /**
   * HID Device Monitor Class
   * Static class for monitoring WebHID device connect/disconnect events
   */
  class HIDDeviceMonitor {
    static startMonitoring() {
      this.shouldMonitor = true;
      if (!this.hasMonitored && navigator.hid) {
        navigator.hid.addEventListener("connect", HIDDeviceMonitor.onConnect);
        navigator.hid.addEventListener("disconnect", HIDDeviceMonitor.onDisconnect);
        this.hasMonitored = true;
      }
    }

    static stopMonitoring() {
      this.shouldMonitor = false;
    }

    static on(e, a) {
      this._listeners[e] = [...this._listeners[e], a];
    }

    static off(e, a) {
      this._listeners[e] = this._listeners[e].filter((listener) => listener !== a);
    }
  }

  // Static properties
  HIDDeviceMonitor._listeners = {
    change: [],
    remove: [],
  };
  HIDDeviceMonitor.shouldMonitor = false;
  HIDDeviceMonitor.hasMonitored = false;

  // Event handlers
  HIDDeviceMonitor.onConnect = (e) => {
    let { device: a } = e;
    HIDDeviceMonitor.shouldMonitor && HIDDeviceMonitor._listeners.change.forEach((listener) => listener(a));
  };

  HIDDeviceMonitor.onDisconnect = (e) => {
    let { device: a } = e;
    if (HIDDeviceMonitor.shouldMonitor) {
      HIDDeviceMonitor._listeners.change.forEach((listener) => listener(a));
      HIDDeviceMonitor._listeners.remove.forEach((listener) => listener(a));
    }
  };

  // Export to global scope
  window.__hidDeviceMonitor = {
    HIDDeviceMonitor: HIDDeviceMonitor
  };

})();
