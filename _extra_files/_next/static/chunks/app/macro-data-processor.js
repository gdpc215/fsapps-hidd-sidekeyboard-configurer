/**
 * Macro Data Processor - Enhanced macro encoding/decoding
 * Extracted from decompilationMain.js (functions k, A, D, B)
 * 
 * Complete macro processing system with:
 * - Decoding macro data from device format
 * - Encoding macro data to device format
 * - Building macro event lists from browser events
 * - Converting browser events to macro format
 */

(function() {
  'use strict';

  // Get dependencies
  const { byteArrayToInt: f, intToByteArray: T } = window.__hidCommunication;
  const { mouseButtonNames: b } = window.__keyMappings;
  let R, O;

  /**
   * Get mouse/key name for display
   */
  const getEventName = (e, a) => {
    if (1 == a) return b[e];
    if (3 == a) return 255 == e ? "Scroll Down" : "Scroll Up";
    if (4 == a) return 255 == e ? "Scroll Left" : "Scroll Right";
    {
      // This requires S.V from the main context
      let a = window.__macroDataSource ? window.__macroDataSource.find((a) => a.value2 == e) : null;
      return (null == a ? void 0 : a.name) || e + "";
    }
  };

  /**
   * Decode macro data from device byte array
   * @param {Uint8Array} e - Raw macro data from device
   * @param {Array} a - Macro list template
   * @returns {Array} Decoded macro list with events
   */
  const decodeMacroData = (e, a) => {
    return a.map((a, l) => {
      if ((255 == e[2 * l] && 255 == e[2 * l + 1]) || 0 == e[2 * l]) return a;
      let u = f([e[2 * l], e[2 * l + 1]]);
      if (u > 4096) return a;
      let v = false,
        n = [];
      do {
        let a = f([e[u], e[u + 1]]),
          l = 1;
        (63 & e[u + 2]) == 2
          ? (l = 2)
          : (63 & e[u + 2]) == 4
          ? (l = 3)
          : (63 & e[u + 2]) == 5 && (l = 4);
        let d = (e[u + 2] >> 6) & 1 ? 1 : 2,
          t = e[u + 3];
        n.push({
          name: getEventName(t, l),
          code: t,
          type: l,
          action: d,
          delay: a,
        });
        v = !!((e[u + 2] >> 7) & 1) || 0 == e[u + 2];
        u += 4;
      } while (!v);
      return {
        ...a,
        list: n,
      };
    });
  };

  /**
   * Encode macro list to device byte format
   * @param {Array} e - Macro list with events
   * @returns {Uint8Array} Encoded byte array for device
   */
  const encodeMacroData = (e) => {
    let a = Array(64).fill(255).concat(Array(4032).fill(0)),
      l = 64;
    
    e.map((e, u) => {
      if (0 == e.list.length) return;
      let [v, n] = T(l);
      a[2 * u] = v;
      a[2 * u + 1] = n;
      
      e.list.map((u, v) => {
        let n = 0;
        1 == u.action && (n |= 64);
        1 == u.type && (n |= 3);
        2 == u.type && (n |= 2);
        3 == u.type && (n |= 4);
        4 == u.type && (n |= 5);
        v == e.list.length - 1 && (n |= 128);
        
        let [d, t] = T(u.delay || 0);
        a[l + 4 * v] = d;
        a[l + 4 * v + 1] = t;
        a[l + 4 * v + 2] = n;
        a[l + 4 * v + 3] = u.code;
      });
      l += 4 * e.list.length;
    });
    
    return a;
  };

  /**
   * Build macro event list from browser event
   * @param {Array} e - Existing event list
   * @param {Event} a - Browser event
   * @param {number} l - Timestamp
   * @param {number} u - Optional fixed delay
   * @returns {Array} Updated event list
   */
  const buildMacroEventList = (e, a, l, u) => {
    let v = browserEventToMacro(a);
    if (!(e.length > 0)) {
      return [
        {
          ...v,
          time: l,
          delay: 0,
        },
      ];
    }
    {
      let a = e.at(-1);
      if (void 0 === a) return [];
      {
        let n = e.slice(0, -1),
          d = [
            {
              ...a,
              delay: u || l - (a.time || 1),
            },
            {
              ...v,
              time: l,
              delay: 0,
            },
          ];
        return n.length > 0 ? [...n, ...d] : d;
      }
    }
  };

  /**
   * Convert browser event to macro format
   * @param {Event} e - Browser event (KeyboardEvent, MouseEvent, WheelEvent)
   * @returns {Object} Macro event object
   */
  const browserEventToMacro = (e) => {
    // Get keyMapping from window context
    R = R || window.__keyMapping;
    
    if (e instanceof WheelEvent) {
      let a = "Scroll",
        l = 0,
        u = 0;
      
      if (0 == e.deltaX) {
        a = e.deltaY < 0 ? "Scroll Up" : "Scroll Down";
        l = e.deltaY < 0 ? 1 : 255;
        u = 3;
      } else if (0 == e.deltaY) {
        a = e.deltaX > 0 ? "Scroll Left" : "Scroll Right";
        l = e.deltaX > 0 ? 255 : 1;
        u = 4;
      }
      
      return {
        name: a,
        code: l,
        type: u,
        action: 2,
      };
    }
    
    if (e instanceof MouseEvent) {
      let a = [
            "Mouse L-Button",
            "Mouse M-Button",
            "Mouse R-Button",
            "Mouse Backward",
            "Mouse Forward",
          ][e.button] || e.button + "",
        l = 0;
      
      switch (e.button) {
        case 0:
          l = 1;
          break;
        case 1:
          l = 4;
          break;
        case 2:
          l = 2;
          break;
        case 3:
          l = 16;
          break;
        case 4:
          l = 8;
      }
      
      return {
        name: a,
        code: l,
        type: 1,
        action: "mousedown" == e.type ? 1 : 2,
      };
    }
    
    // Keyboard event
    return {
      name: e.key.toUpperCase(),
      code: R[e.code],
      type: 2,
      action: "keydown" == e.type ? 1 : 2,
    };
  };

  // Export to global scope
  window.__macroDataProcessor = {
    decodeMacroData: decodeMacroData,
    encodeMacroData: encodeMacroData,
    buildMacroEventList: buildMacroEventList,
    browserEventToMacro: browserEventToMacro,
    getEventName: getEventName
  };

})();
