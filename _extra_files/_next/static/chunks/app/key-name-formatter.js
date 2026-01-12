/**
 * Key Name Formatter - Display formatting for keyboard keys
 * Extracted from decompilationMain.js (function I)
 * 
 * Formats key names for UI display, handling:
 * - Standard keys with modifier combinations
 * - Macro keys
 * - Mouse movements
 * - Custom key assignments
 */

(function() {
  'use strict';

  /**
   * Format key name for display
   * @param {Array} e - Key definitions array
   * @param {number} a - Key type
   * @param {number} l - Key code/value1
   * @param {number} u - Value2
   * @param {number} v - Value3
   * @param {Function} n - Translation function
   * @returns {string} Formatted key name
   */
  const formatKeyName = (e, a, l, u, v, n) => {
    // Type 32: Standard key combinations with modifiers
    if (32 == a) {
      let a = e.find((e) => 32 == e.type && e.value2 == u),
        v = "",
        n = "",
        d = "",
        t = "",
        o = "",
        c = "",
        i = "",
        s = "";
      
      // Parse modifier bits
      if (0 != l) {
        o = 1 & l ? "LCTRL" : "";
        d = (l >> 1) & 1 ? "LSHIFT" : "";
        v = (l >> 2) & 1 ? "LALT" : "";
        i = (l >> 3) & 1 ? "LWIN" : "";
        c = (l >> 4) & 1 ? "RCTRL" : "";
        t = (l >> 5) & 1 ? "RSHIFT" : "";
        n = (l >> 6) & 1 ? "RALT" : "";
        s = (l >> 7) & 1 ? "RWIN" : "";
      }
      
      return [o, i, v, d, c, n, t, s, (null == a ? void 0 : a.name) || ""]
        .filter((e) => "" != e)
        .join("+");
    }
    
    // Type 96: Macro keys
    if (96 == a) return "M" + l;
    
    // Type 112: Special functions
    if (112 == a) return 255 == l ? n("70007") : 1 == l ? n("70006") : "";
    
    // Other types (not MouseMove)
    if (a != 17) { // c.MouseMove = 17
      let d = e.find(
        (e) => e.type == a && e.value1 == l && e.value2 == u && e.value3 == v
      );
      return (null == d ? void 0 : d.langid)
        ? n(d.langid)
        : (null == d ? void 0 : d.name) || "";
    }
    
    // MouseMove type
    {
      let l = e.find((e) => e.type == a);
      return (null == l ? void 0 : l.langid)
        ? n(l.langid)
        : (null == l ? void 0 : l.name) || "光标移动";
    }
  };

  // Export to global scope
  window.__keyNameFormatter = {
    formatKeyName: formatKeyName
  };

})();
