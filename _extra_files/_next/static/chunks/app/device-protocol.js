// Device Protocol - High-level device command interface
// Extracted from decompilationMain.js - Lines ~175-351

window.__deviceProtocol = (function() {
  const { createHIDDevice } = window.__hidCommunication;

  // Device Command Queue and Protocol Handler
  class DeviceProtocol {
    refresh(e) {
      this.hid = createHIDDevice(e._device);
      this.deviceInfo = e;
      this.commandQueue = [];
    }

    get commandQueueWrapper() {
      return {
        push: (e) => {
          this.commandQueue.push(e);
        },
        shift: () => this.commandQueue.shift(),
        length: () => this.commandQueue.length,
      };
    }

    async timeout(e) {
      return new Promise((a, l) => {
        let u = setTimeout(() => {
          clearTimeout(u), a(void 0);
        }, e);
      });
    }

    async getKeyLayoutBytes(e) {
      // Key layout retrieval implementation
    }

    async setKeyMacroBytes(e) {
      // Set key macro implementation
    }

    async getKeyRGBBytes(e) {
      // Get RGB color implementation
    }

    async setKeyRGBBytes(e) {
      // Set RGB color implementation
    }

    async getMacroBytes(e) {
      // Get macro data implementation
    }

    async restoreFactorySettings() {
      // Factory reset implementation
    }

    async goToIAP() {
      let e = Array(64).fill(0);
      e[0] = 170;
      e[1] = 170;
      e[2] = 7;
      await this.hid.write(e);
    }

    async sendDeviceData(e) {
      await this.hid.open();
      let a = await this.hid.write(e);
      return await this.timeout(100), a;
    }

    async sendData(e) {
      await this.hid.open();
      let a = await this.hid.write(e);
      return await this.timeout(100), a;
    }

    async getDeviceData(e) {
      await this.hid.open();
      await this.hid.write(e);
      let a = await this.hid.read(e.length);
      return await this.timeout(100), a;
    }

    async flushQueue() {
      if (this.commandQueue.length > 0) {
        let e = this.commandQueue.shift();
        if (e) {
          let a = await e();
          return (
            await this.timeout(100),
            this.commandQueue.length > 0
              ? (this.flushQueue(), a)
              : (console.log("queue empty"), a)
          );
        }
      }
    }

    getHID() {
      return this.hid;
    }

    async webhid_read_command() {
      // Read command implementation
    }

    async webhid_send_command(e, a) {
      await this.hid.open();
      let l = Array(64).fill(0);
      l[0] = 170;
      l[1] = 170;
      l[2] = e;
      a && (l[3] = a);
      await this.hid.write(l);
    }

    async webhid_write_command(e, a) {
      await this.hid.open();
      let l = Array(64).fill(0);
      l[0] = 170;
      l[1] = 170;
      l[2] = e;
      a && (l[3] = a);
      await this.hid.write(l);
    }

    constructor(e) {
      this.deviceInfo = e;
      this.hid = createHIDDevice(e._device);
      this.commandQueue = [];
    }
  }

  // Helper to get/initialize device
  let L = async () => {
    let e = await window.__hidDeviceCore.deviceManager.devices();
    if (e.length > 0) return new DeviceProtocol(e[0]);
  };

  return {
    DeviceProtocol,
    initDevice: L
  };
})();
