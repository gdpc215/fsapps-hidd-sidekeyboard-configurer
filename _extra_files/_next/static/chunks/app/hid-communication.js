// HID Communication Protocol - Device read/write operations
// Extracted from decompilationMain.js - Lines ~96-174

window.__hidCommunication = (function() {
  const { generateDeviceId } = window.__hidDeviceCore;

  // HID Device Communication Class
  class HIDDevice {
    async open() {
      return (
        this._hidDevice &&
          !this._hidDevice._device.opened &&
          ((this.openPromise = this._hidDevice._device.open()),
          this.setupListeners(),
          await this.openPromise),
        Promise.resolve()
      );
    }

    addListeners(e) {
      this._hidDevice && (this._hidDevice._device.oninputreport = e);
    }

    setupListeners() {
      const { deviceCache: y, collectionCache: C } = window.__hidDeviceCore;
      this._hidDevice &&
        this._hidDevice._device.addEventListener("inputreport", (e) => {
          0 !== C[this.address].length
            ? C[this.address].shift()(new Uint8Array(e.data.buffer))
            : y[this.address].push({
                currTime: Date.now(),
                message: new Uint8Array(e.data.buffer),
              });
        });
    }

    read(e) {
      const { deviceCache: y, collectionCache: C } = window.__hidDeviceCore;
      if (((C[this.address] = []), y[this.address].length > 0)) {
        var a;
        e(
          void 0,
          null === (a = y[this.address].shift()) || void 0 === a
            ? void 0
            : a.message
        );
      } else C[this.address].push((a) => e(void 0, a));
    }

    fastForwardGlobalBuffer(e) {
      const { deviceCache: y } = window.__hidDeviceCore;
      let a = y[this.address].length;
      for (; a; )
        if ((a--, y[this.address][0].currTime < e)) y[this.address].shift();
        else break;
    }

    async write(e) {
      var a;
      const { collectionCache: C } = window.__hidDeviceCore;
      await this.openPromise;
      let l = new Uint8Array(e.slice(1));
      (C[this.address] = []),
        this.fastForwardGlobalBuffer(Date.now()),
        await (null === (a = this._hidDevice) || void 0 === a
          ? void 0
          : a._device.sendReport(0, l));
    }

    constructor(e) {
      // e is an address string, look up the device from the cache
      const { deviceCache: y, collectionCache: C } = window.__hidDeviceCore;
      
      if (
        ((this.interface = -1),
        (this.vendorId = -1),
        (this.productId = -1),
        (this.productName = ""),
        (this.address = ""),
        (this.openPromise = Promise.resolve()),
        (this.readP = window.__hidDeviceCore.promiseRaceHelper((e) => this.read(e))),
        "demo" == e)
      ) {
        (this.vendorId = 26813),
          (this.productId = 56572),
          (this.productName = "Test");
        return;
      }
      
      const { deviceManager: x } = window.__hidDeviceCore;
      (this._hidDevice = x._cache[e]),
        this._hidDevice &&
          ((this.vendorId = this._hidDevice.vendorId),
          (this.productId = this._hidDevice.productId),
          (this.address = this._hidDevice.address),
          (this.interface = this._hidDevice.interface),
          (this.productName = this._hidDevice.productName),
          (y[this.address] = y[this.address] || []),
          (C[this.address] = C[this.address] || []),
          this._hidDevice._device.opened || this.open());
    }
  }

  // Utility functions
  let w = {},
    M = {},
    f = (e) => {
      let [a, l] = e;
      return (l << 8) | a;
    },
    T = (e) => [255 & e, e >> 8],
    P = (e) => new HIDDevice(e);

  return {
    HIDDevice,
    byteArrayToInt: f,
    intToByteArray: T,
    createHIDDevice: P,
    cache: w,
    reportCache: M
  };
})();
