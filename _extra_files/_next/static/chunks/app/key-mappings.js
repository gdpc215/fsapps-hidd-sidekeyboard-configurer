// Key Mappings and Constants
// Extracted from decompilationMain.js - Lines ~700-780

window.__keyMappings = (function() {
  // Device model constants
  const DeviceModels = {
    AT405: "AT405",
    M951: "951",
    M9800: "9800",
    M9520: "9520"
  };

  // Key types
  const KeyTypes = {
    MouseMove: 17,
    Standard: 32,
    CustomCombination: 255
  };

  // Delay ranges
  const DelayRange = {
    Min: 60,
    Max: 65534
  };

  // Duration presets
  const Duration = {
    Duration0: 0,
    Duration1: 120,
    Duration2: 300,
    Duration3: 600,
    Duration4: 1800,
    DurationFE: "Custom",
    DurationFF: 65535
  };

  // Auto-sleep times
  const AutoSleepTime = {
    "2min": 120,
    "5min": 300,
    "10min": 600,
    "30min": 1800
  };

  // Keyboard code mapping (from window.__keyMapping)
  const R = window.__keyMapping;

  // Mouse button names
  const b = [
    "0",
    "Mouse L-Button",
    "Mouse R-Button",
    "0",
    "Mouse M-Button",
    "0",
    "0",
    "0",
    "Mouse Forward",
    "0",
    "0",
    "0",
    "0",
    "0",
    "0",
    "0",
    "Mouse Backward",
  ];

  // Get key name function
  const I = (e, a, l, u, v, n) => {
    if (32 == a) {
      let a = Object.entries(R).find((a) => {
        let [l, u] = a;
        return u == e;
      });
      return a ? a[0] : "Unknown";
    }
    if (96 == a) return b[e];
    if (112 == a) return "Macro " + e;
    if (a != KeyTypes.MouseMove) {
      let l = e.find((e) => e.type == a);
      return (null == l ? void 0 : l.langid)
        ? n(l.langid)
        : (null == l ? void 0 : l.name) || "Unknown";
    }
    {
      let l = e.find((e) => e.type == a);
      return (null == l ? void 0 : l.langid)
        ? n(l.langid)
        : (null == l ? void 0 : l.name) || "光标移动";
    }
  };

  // Get special key name
  const O = (e, a) => {
    if (1 == a) return "Mouse L-Button";
    if (3 == a) return "Mouse R-Button";
    if (4 == a) return "Mouse M-Button";
    {
      let a = window.__jsonMappingS.V.find((a) => a.value2 == e);
      return (null == a ? void 0 : a.name) || e + "";
    }
  };

  return {
    DeviceModels,
    KeyTypes,
    DelayRange,
    Duration,
    AutoSleepTime,
    keyCodeMap: R,
    mouseButtonNames: b,
    getKeyName: I,
    getSpecialKeyName: O
  };
})();
