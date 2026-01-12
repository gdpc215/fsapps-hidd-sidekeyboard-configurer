// HID Device Core - Low-level device communication
// Extracted from decompilationMain.js - Lines ~17-95

window.__hidDeviceCore = (function() {
  let y = {},
    C = {},
    _ = (e) => () =>
      Promise.race([
        new Promise((a, l) => {
          e((e, u) => {
            e ? l(e) : a(u);
          });
        }),
        new Promise((e, a) => {
          setTimeout(() => {
            e([]);
          }, 200);
        }),
      ]),
    g = (e) =>
      e.filter((e) => {
        var a;
        return null === (a = e.collections) || void 0 === a
          ? void 0
          : a.some(
              (e) =>
                (2 === e.usage && 65280 === e.usagePage) ||
                (0 === e.usage && 1 === e.usagePage) ||
                (1 === e.usage && 65280 === e.usagePage)
            );
      }),
    K = () =>
      (self.crypto && self.crypto.randomUUID && self.crypto.randomUUID()) ||
      "path:".concat(Math.random()),
    h = (e) => {
      var a, l;
      let u = e._address || K();
      e._address = u;
      let v = {
        _device: e,
        usage: 2,
        usagePage: 65280,
        interface: 1,
        vendorId: null !== (a = e.vendorId) && void 0 !== a ? a : -1,
        productId: null !== (l = e.productId) && void 0 !== l ? l : -1,
        address: u,
        productName: e.productName,
      };
      return (x._cache[u] = v);
    },
    x = {
      _cache: {},
      requestDevice: async () => {
        let e = await navigator.hid.requestDevice({
          filters: window.__hidDeviceFilters || [],
        });
        return e.forEach(h), e[0];
      },
      getFilteredDevices: async () => {
        try {
          return g(await navigator.hid.getDevices());
        } catch (e) {
          return [];
        }
      },
      devices: async function () {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          a = await x.getFilteredDevices();
        if (0 === a.length || e) {
          await x.requestDevice();
          a = await x.getFilteredDevices();
        }
        return a.map(h);
      },
    };

  return {
    deviceCache: y,
    collectionCache: C,
    promiseRaceHelper: _,
    filterDevices: g,
    generateDeviceId: K,
    createDeviceInfo: h,
    deviceManager: x
  };
})();
