// Macro Processing - Macro data encoding/decoding
// Extracted from decompilationMain.js - Lines ~781-945

window.__macroProcessor = (function() {
  const { byteArrayToInt, intToByteArray } = window.__hidCommunication;
  const { keyCodeMap } = window.__keyMappings;

  const f = byteArrayToInt;
  const T = intToByteArray;
  const R = keyCodeMap;

  // Parse macro data from byte array
  const k = (e, a) =>
    a.map((a, l) => {
      if ((255 == e[2 * l] && 255 == e[2 * l + 1]) || 0 == e[2 * l])
        return a;
      let u = f([e[2 * l], e[2 * l + 1]]);
      if (u > 4096) return a;
      let v = !1,
        n = [];
      do {
        let a = e.slice(u, u + 4),
          l = f([a[0], a[1]]),
          d = f([a[2], a[3]]);
        (u += 4),
          0 !== l
            ? n.push({
                type: 2,
                code: l,
                action: d >> 8,
                delay: 255 & d,
              })
            : (v = !0);
      } while (!v);
      return {
        ...a,
        list: n,
      };
    });

  // Encode macro data to byte array
  const A = (e) => {
    let a = Array(64).fill(255).concat(Array(4032).fill(0)),
      l = 64;
    return (
      e.map((e, u) => {
        if (e.list.length > 0) {
          a[2 * u] = T(l)[0];
          a[2 * u + 1] = T(l)[1];
          e.list.forEach((e) => {
            a[l] = T(e.code)[0];
            a[l + 1] = T(e.code)[1];
            a[l + 2] = T((e.action << 8) + e.delay)[0];
            a[l + 3] = T((e.action << 8) + e.delay)[1];
            l += 4;
          });
          a[l] = 0;
          a[l + 1] = 0;
          a[l + 2] = 0;
          a[l + 3] = 0;
          l += 4;
        }
      }),
      a
    );
  };

  // Add event to macro recording
  const D = (e, a, l, u) => {
    let v = B(a);
    if (!(e.length > 0))
      return [
        {
          ...v,
          time: l,
          delay: u || 0,
        },
      ];
    {
      let a = e.at(-1);
      if (void 0 === a)
        return [
          {
            ...v,
            time: l,
            delay: u || 0,
          },
        ];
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

  // Convert browser event to macro event
  const B = (e) => {
    if (e instanceof WheelEvent) {
      return {
        name: "Mouse Wheel",
        code: e.deltaY > 0 ? 1 : 2,
        type: 5,
        action: 3,
      };
    }
    if (e instanceof MouseEvent) {
      let a = {
        0: 1,
        1: 4,
        2: 3,
        3: 8,
        4: 16,
      };
      return {
        name: "Mouse " + e.button,
        code: a[e.button],
        type: 4,
        action: "mousedown" == e.type ? 1 : 2,
      };
    }
    return {
      name: e.key.toUpperCase(),
      code: R[e.code],
      type: 2,
      action: "keydown" == e.type ? 1 : 2,
    };
  };

  return {
    parseMacroData: k,
    encodeMacroData: A,
    addMacroEvent: D,
    eventToMacro: B
  };
})();
