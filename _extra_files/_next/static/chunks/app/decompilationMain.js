window.__decompilationMain = function (e, a, l) {
  "use strict";
  l.r(a),
    l.d(a, {
      default: function () {
        return a1;
      },
    });
  
  // Load extracted HID modules if available (for testing modular structure)
  // These expose window.__hidDeviceCore, __hidCommunication, __deviceProtocol, __keyboardAPI, __keyMappings, __macroProcessor
  // If modules are not loaded, the inline code below will be used as fallback
  
  var u,
    v,
    n,
    d,
    t,
    o,
    c,
    i,
    s,
    m,
    p = l(57437),
    r = l(2265);
  
  // HID Device Core - extracted to hid-device-core.js
  let { deviceCache: y, collectionCache: C, promiseRaceHelper: _, filterDevices: g, generateDeviceId: K, createDeviceInfo: h, deviceManager: x } = window.__hidDeviceCore;
  
  // Device Protocol Wrapper - extracted to device-protocol-wrapper.js
  let F = window.__deviceProtocolWrapper.DeviceProtocolWrapper;

  // Keyboard Controller - extracted to keyboard-controller.js
  let j = window.__keyboardController.KeyboardController;
  
  // Wrapper for getKeyboardLayout that needs access to webpack's l() function
  j.prototype.getKeyboardLayout = async function() {
    return await l(3264)(
      "./"
        .concat(this.vendorId.toString(16).padStart(4, "0"), "_")
        .concat(this.productId.toString(16).padStart(4, "0"), ".json")
    );
  };
  
  let L = async () => {
    let e = await x.devices();
    if (e.length > 0) return new j(new F(e[0].address));
  };
  l(8946),
    ((u = o || (o = {})).AT405 = "AT405"),
    (u.M951 = "951"),
    (u.M9800 = "9800"),
    (u.M9520 = "9520"),
    ((v = c || (c = {}))[(v.MouseMove = 17)] = "MouseMove"),
    (v[(v.Standard = 32)] = "Standard"),
    (v[(v.CustomCombination = 255)] = "CustomCombination"),
    ((n = i || (i = {}))[(n.Min = 60)] = "Min"),
    (n[(n.Max = 65534)] = "Max"),
    ((d = s || (s = {}))[(d.Duration0 = 0)] = "Duration0"),
    (d[(d.Duration1 = 120)] = "Duration1"),
    (d[(d.Duration2 = 300)] = "Duration2"),
    (d[(d.Duration3 = 600)] = "Duration3"),
    (d[(d.Duration4 = 1800)] = "Duration4"),
    (d.DurationFE = "Custom"),
    (d[(d.DurationFF = 65535)] = "DurationFF"),
    ((t = m || (m = {}))[(t["2min"] = 120)] = "2min"),
    (t[(t["5min"] = 300)] = "5min"),
    (t[(t["10min"] = 600)] = "10min"),
    (t[(t["30min"] = 1800)] = "30min");
  let R = window.__keyMapping;
  // Key Name Formatter - extracted to key-name-formatter.js
  let I = window.__keyNameFormatter.formatKeyName;
  var S = JSON.parse(window.__jsonMappingS);
  // Macro Processor - extracted to macro-processor.js
  // The module provides these functions, but we need the local O function with S.V dependency
  // Macro Data Processor - extracted to macro-data-processor.js
  // Expose S.V for the module to access
  window.__macroDataSource = S.V;
  let { decodeMacroData: k, encodeMacroData: A, buildMacroEventList: D, browserEventToMacro: B, getEventName: O } = window.__macroDataProcessor;
  
  var E = JSON.parse(window.jsonMappingFullKb),
    U = l(46550),
    W = l(43949),
    X = l(56212),
    V = l(740);
  let G = ["en", "cn", "en", "ru", "fr", "es", "pt", "ja", "cz", "ko", "ar"],
    H = "common",
    z = "i18next";
  function Z(e, a) {
    let [l, u] = (0, X.Z)([z]),
      v = (0, W.$G)(e, a),
      { i18n: n } = v,
      d = (e, a) => {
        if (null == a ? void 0 : a.i18next) return a.i18next;
        switch (e) {
          case "zh":
            return "cn";
          case "en":
          default:
            return "en";
          case "ru":
            return "ru";
          case "fr":
            return "fr";
          case "es":
            return "es";
          case "pt":
            return "pt";
          case "ja":
            return "ja";
          case "cz":
            return "cz";
          case "ko":
            return "ko";
          case "ar":
            return "ar";
        }
      };
    return (
      (0, r.useEffect)(() => {
        let e = navigator.language.slice(0, 2);
        n.changeLanguage(d(e, l));
      }, [l, n]),
      {
        ...v,
        changeLanguage: (e) => {
          n.changeLanguage(e),
            u(z, e, {
              path: "/",
            });
        },
      }
    );
  }
  U.ZP.use(W.Db)
    .use((0, V.Z)((e, a) => l(94781)("./".concat(e, "/").concat(a, ".json"))))
    .init({
      ...(function () {
        let e =
            arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : "en",
          a =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : H;
        return {
          supportedLngs: G,
          fallbackLng: "en",
          lng: e,
          fallbackNS: H,
          defaultNS: H,
          ns: a,
        };
      })(),
      lng: void 0,
    });
  let Q = (0, r.createContext)({});
  var Y = function (e) {
      let { children: a } = e,
        [l, u] = (0, r.useState)(0),
        [v, n] = (0, r.useState)(0),
        [d, t] = (0, r.useState)(),
        [o, c] = (0, r.useState)([]),
        [i, s] = (0, r.useState)([]),
        [m, y] = (0, r.useState)(),
        [C, _] = (0, r.useState)([]),
        [g, K] = (0, r.useState)([]),
        [h, x] = (0, r.useState)(),
        [N, w] = (0, r.useState)(),
        [M, f] = (0, r.useState)(),
        [T, P] = (0, r.useState)(!1),
        { t: R } = Z("common"),
        b = async () => {
          let e = new j(new F("demo"));
          y(e);
          let a = await e.getKeyboardLayout();
          t(a), c(E(a)), B(a);
        },
        O = async function () {
          let e =
            arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : "product";
          if ("demo" == e) return await b();
          let a = await L();
          if (void 0 == a) return !1;
          if ((y(a), "Bootloader" == a.productName)) return P(!0), !1;
          a.listeners.push({
            name: "light",
            fn: (e) => {
              let a = e[2],
                [] = e.slice(6, 4 + a);
              w({
                type: e[6],
                mode: e[7],
                brightness: e[8],
                speed: e[9],
                direction: e[10],
                color: e[11],
                h: e[12],
                s: e[13],
                v: e[14],
              });
            },
          });
          let l = await a.getKeyboardConfig();
          f(l), n(l.profile);
          let u = await a.getKeyboardLayout();
          t(u), X(a);
          let v = E(u);
          D(await a.getKeyInfos(v, 0)), V(a), B(u);
        },
        A = () => S.V,
        D = (e) => {
          let a = A();
          c(
            e.map((e, l) => {
              let { new_type: u, new_code1: v, new_code2: n, new_code3: d } = e;
              return {
                ...e,
                new_name: I(a, u, v, n, d, R),
              };
            })
          );
        },
        B = (e) => {
          K(e.light ? e.light : []);
        },
        E = (e) => {
          let a = Array(e.layouts.key_index_max).fill({
            profile: 0,
            key_name: "",
            key_code: 0,
            key_index: 0,
            key_type: 0,
            new_name: "",
            new_type: 0,
            new_code1: 0,
            new_code2: 0,
            new_code3: 0,
            color: "FFFFFF",
          });
          return (
            e.layouts.keys.map((e) => {
              a[e.index] = {
                profile: 0,
                key_name: e.name,
                key_code: e.code,
                key_index: e.index,
                key_type: e.type,
                new_name: e.name,
                new_type: e.type,
                new_code1: 0,
                new_code2: e.code,
                new_code3: 0,
                color: "FFFFFF",
              };
            }),
            a
          );
        },
        U = (e) => {
          let a = [...Array(16)].map((e, a) => ({
            name: "M" + a,
            list: [],
          }));
          0 == e.length ? _(a) : _(k(e, a));
        },
        W = async (e) => {
          if (m) {
            let a = await (null == m ? void 0 : m.getCurKeyInfosData(o, e)),
              l = A();
            c(
              a.map((e) => {
                let {
                  new_type: a,
                  new_code1: u,
                  new_code2: v,
                  new_code3: n,
                } = e;
                return {
                  ...e,
                  new_name: I(l, a, u, v, n, R),
                };
              })
            );
          }
        },
        X = async (e) => {
          e && w(await (null == e ? void 0 : e.getLightConfig()));
        },
        V = async (e) => {
          e && U(await (null == e ? void 0 : e.getMacroData()));
        };
      return (0, p.jsx)(Q.Provider, {
        value: {
          keyboardLayout: d,
          currentLayer: l,
          setCurrentLayer: u,
          currentProfile: v,
          setCurrentProfile: n,
          keyInfos: o,
          setKeyInfos: c,
          connectKeyboard: O,
          connectedKeyboard: m,
          macroData: i,
          setMacroData: s,
          macroList: C,
          setMacroList: _,
          lightConfig: N,
          setLightConfig: w,
          keyboardConfig: M,
          lightEffectConfig: g,
          currentLightEffect: h,
          setCurrentLightEffect: x,
          updateKeyInfo: (e, a) => {
            o[a] = {
              ...o[a],
              new_name: e.langid ? R(e.langid) : e.name,
              new_code1: e.value1,
              new_code2: e.value2,
              new_code3: e.value3,
              new_type: e.type,
            };
            let u = [...o];
            c(u), null == m || m.setKeyInfos(u, l, a);
          },
          updateKeyInfoColor: (e, a) => {
            (o[a] = {
              ...o[a],
              color: e,
            }),
              c([...o]),
              null == m || m.setKeyColorInfo(o[a]);
          },
          resetKeyboardData: () => {
            n(0), u(0), W(0), m && (X(m), V(m));
          },
          disconnectKeyboard: () => {
            y(void 0);
          },
          updateKeyInfos: (e, a) => {
            null == m || m.setKeyInfos(e, a);
          },
          reloadKeyInfo: W,
          upgrade: T,
          setUpgrade: P,
          updateKeyInfoName: D,
        },
        children: a,
      });
    },
    J = l(78796),
    q = l(68499),
    $ = l(1677),
    ee = l(20765),
    ea = l(8196),
    el = l(49911),
    eu = l(21788),
    ev = l(49270),
    en = l(27924),
    ed = l(16152),
    et = l(22053),
    eo = l(20517),
    ec = l(47749),
    ei = l(86333),
    es = l(77951),
    em = l(46402),
    ep = l(74015),
    er = l(12610),
    ey = JSON.parse(
      '{"951":{"user_size":28,"boot_size":4,"boot_startaddr":0},"9520":{"user_size":30,"boot_size":2,"boot_startaddr":"0x7800"},"9800":{"user_size":16,"boot_size":2,"boot_startaddr":"0x7800"},"AT405":{"user_size":232,"boot_size":24,"boot_startaddr":"0x08000000","falsh_startaddr":"0x08000000"}}'
    ),
    eC = l(99376),
    e_ = l(27648),
    eg = function () {
      (0, J.p)();
      let {
          connectedKeyboard: e,
          keyboardConfig: a,
          keyInfos: l,
          keyboardLayout: u,
          setUpgrade: v,
          upgrade: n,
          updateKeyInfoName: d,
        } = (0, r.useContext)(Q),
        { t, changeLanguage: c, i18n: i } = Z("common"),
        { isOpen: s, onOpen: m, onClose: y } = (0, q.q)(),
        [C, _] = (0, r.useState)(0),
        [g, K] = (0, r.useState)(""),
        [h, x] = (0, r.useState)(""),
        [N, w] = (0, r.useState)(!1);
      (0, eC.useRouter)();
      let M = (0, q.q)(),
        f = async () => {
          K(t("90021")), M.onOpen();
          let l = await fetch("./update.json"),
            u = await l.json(),
            v =
              (null == e ? void 0 : e.vendorId.toString(16).padStart(4, "0")) +
              "_" +
              (null == e ? void 0 : e.productId.toString(16).padStart(4, "0"));
          x(v);
          let { version: n } = u[v];
          parseInt(n) > ((null == a ? void 0 : a.firmware) || 0)
            ? (K(t("90022") + n), w(!0))
            : K(t("90023"));
        },
        T = async () => {
          K(t("90024")),
            v(!0),
            ((null == u ? void 0 : u.mcu_type) || "9520") == o.AT405
              ? null == e || e.startUpdateForArtery()
              : null == e || e.startUpdate(),
            _(1);
        },
        P = async () => {
          let e = await L();
          if (e) return e;
        },
        F = async () => {
          _(2);
          let e = await P();
          if (!e) return !1;
          let a = (null == u ? void 0 : u.mcu_type) || o.M9520,
            l = JSON.parse(JSON.stringify(ey))[a],
            v = await fetch("./update.json"),
            { version: n, file: d } = (await v.json())[h],
            t = await fetch(d),
            c = Array.from(new Uint8Array(await t.arrayBuffer()));
          a == o.AT405 ||
            ((a == o.M951 || a == o.M9520 || a == o.M9800) && j(l, [...c], e));
        },
        j = async (e, a, l) => {
          let u = 1024 * e.user_size,
            n = 1024 * e.boot_size,
            d = e.boot_startaddr,
            t = 0;
          0 == d ? ((a = a.splice(n, u)), (t = n)) : (a = a.splice(0, u));
          let o = [...a];
          await l.conenctBootLoader(),
            await l.startWriteRom(t, o.length),
            _(10);
          for (let e = 0; e < o.length; ) {
            _((80 * e) / o.length + 10);
            let a = Math.min(64, o.length - e),
              u = o.slice(e, e + a);
            await l.updateRom(u), (e += a);
          }
          _(92), await l.checkRom(), await l.endUpdate(), _(100), v(!1);
        },
        R = (e) => {
          c(e);
        };
      return (
        (0, r.useEffect)(() => {
          i.resolvedLanguage && d(l);
        }, [i.resolvedLanguage]),
        (0, p.jsxs)("section", {
          className:
            "topbar h-[3.5rem] bg-lw-snuff-50 shadow shadow-lw-snuff-200 flex justify-between items-center py-4 px-10 w-full",
          children: [
            (0, p.jsx)("div", {
              className: "",
              children: e
                ? (0, p.jsxs)("div", {
                    className: "text-white",
                    children: [
                      (0, p.jsxs)("span", {
                        className: "text-black",
                        children: [t("200"), ":"],
                      }),
                      "  ",
                      (0, p.jsx)("span", {
                        className:
                          "font-semibold font-mono bg-gray-700 px-4 py-1.5 rounded ml-4",
                        children: e.productName,
                      }),
                    ],
                  })
                : (0, p.jsxs)($.z, {
                    "aria-label": "add keyboard",
                    className:
                      "bg-[#00070cf] hover:bg-[#338fed] text-white rounded-sm",
                    size: "sm",
                    onClick: () => {},
                    children: [
                      (0, p.jsx)(er.d, {
                        className: "mr-2",
                        fontSize: 10,
                      }),
                      " 连接键盘",
                    ],
                  }),
            }),
            (0, p.jsx)("div", {
              className: "flex-1 text-gray-300 pl-6 hidden",
              children: t("201"),
            }),
            (0, p.jsxs)("div", {
              className: "px-6 flex gap-3",
              children: [
                (0, p.jsx)(e_.default, {
                  className:
                    "w-10 px-2 hover:cursor-pointer hover:bg-gray-300 rounded",
                  href: "cn" == i.resolvedLanguage ? "./doc" : "./doc-en",
                  children: (0, p.jsx)(ee.u, {
                    label: t("1203"),
                    padding: "0.5rem",
                    children: (0, p.jsxs)("svg", {
                      className: "w-6 fill-gray-600",
                      viewBox: "0 0 1024 1024",
                      version: "1.1",
                      xmlns: "http://www.w3.org/2000/svg",
                      "p-id": "7741",
                      width: "32",
                      height: "32",
                      children: [
                        (0, p.jsx)("path", {
                          d: "M512 85.333333C276.693333 85.333333 85.333333 276.693333 85.333333 512s191.36 426.666667 426.666667 426.666667 426.666667-191.36 426.666667-426.666667S747.306667 85.333333 512 85.333333z m0 768c-188.16 0-341.333333-153.173333-341.333333-341.333333S323.84 170.666667 512 170.666667s341.333333 153.173333 341.333333 341.333333-153.173333 341.333333-341.333333 341.333333z",
                        }),
                        (0, p.jsx)("path", {
                          d: "M511.146667 253.866667c-88.32 0.426667-160 72.746667-160 160.853333 0 23.466667 19.2 42.666667 42.666666 42.666667s42.666667-19.2 42.666667-42.666667c0-41.386667 33.706667-75.306667 74.453333-75.52 41.813333 0.426667 76.16 34.986667 76.8 75.946667-0.213333 29.013333-16.426667 54.826667-41.173333 66.986666-45.653333 20.48-75.946667 65.92-77.226667 117.12v4.906667c0 23.466667 19.2 42.666667 42.666667 42.666667s42.666667-19.2 42.666667-42.666667v-3.84c0.426667-17.28 10.88-33.066667 27.946666-40.746667 55.466667-27.093333 90.026667-82.133333 90.453334-144.64-1.066667-87.893333-73.386667-160.213333-161.92-161.066666zM512 661.12c-23.466667 0-42.666667 19.2-42.666667 42.666667v23.68c0 23.466667 19.2 42.666667 42.666667 42.666666s42.666667-19.2 42.666667-42.666666v-23.68c0-23.466667-19.2-42.666667-42.666667-42.666667z",
                        }),
                      ],
                    }),
                  }),
                }),
                (0, p.jsx)("div", {
                  className:
                    "w-10 px-2 hover:cursor-pointer hover:bg-gray-300 rounded",
                  onClick: f,
                  children: (0, p.jsx)(ee.u, {
                    label: t("1200"),
                    padding: "0.5rem",
                    children: (0, p.jsx)("svg", {
                      className: "w-6 fill-gray-600",
                      viewBox: "0 0 1024 1024",
                      version: "1.1",
                      xmlns: "http://www.w3.org/2000/svg",
                      width: "32",
                      height: "32",
                      children: (0, p.jsx)("path", {
                        d: "M128 810.666667h768v85.333333H128v-85.333333zM554.666667 248.661333V725.333333h-85.333334V248.661333L210.304 507.733333l-60.330667-60.330666L512 85.333333l362.026667 362.026667-60.330667 60.330667L554.666667 248.746667z",
                      }),
                    }),
                  }),
                }),
                (0, p.jsxs)(ea.u_, {
                  isOpen: s,
                  onClose: y,
                  size: "xl",
                  isCentered: !0,
                  children: [
                    (0, p.jsx)(el.Z, {}),
                    (0, p.jsxs)(eu.h, {
                      children: [
                        (0, p.jsx)(ev.x, {
                          children: t("1200"),
                        }),
                        (0, p.jsx)(en.o, {}),
                        (0, p.jsxs)(ed.f, {
                          children: [
                            (0, p.jsxs)(et.xu, {
                              children: [
                                t("90018"),
                                "  ",
                                null == a ? void 0 : a.firmware,
                              ],
                            }),
                            (0, p.jsx)(et.xu, {
                              children: t("1201"),
                            }),
                          ],
                        }),
                        (0, p.jsx)(eo.m, {
                          children: (0, p.jsx)($.z, {
                            variant: "unstyled",
                            className: "new-btn",
                            mr: 3,
                            onClick: y,
                            children: t("90008"),
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, p.jsxs)(ea.u_, {
                  isOpen: M.isOpen,
                  onClose: M.onClose,
                  size: "xl",
                  isCentered: !0,
                  closeOnOverlayClick: !1,
                  children: [
                    (0, p.jsx)(el.Z, {}),
                    (0, p.jsxs)(eu.h, {
                      children: [
                        (0, p.jsx)(ev.x, {
                          children: t("1200"),
                        }),
                        (0, p.jsx)(en.o, {}),
                        (0, p.jsxs)(ed.f, {
                          className: "space-y-3",
                          children: [
                            (0, p.jsxs)(et.xu, {
                              children: [
                                t("90025"),
                                null == a ? void 0 : a.firmware,
                              ],
                            }),
                            (0, p.jsx)(et.xu, {
                              className: "text-red-500 text-lg font-medium",
                              children: g,
                            }),
                            (0, p.jsx)(et.xu, {
                              hidden: 100 != C,
                              children: t("90026"),
                            }),
                            n &&
                              (0, p.jsxs)(et.xu, {
                                className: "space-y-2",
                                children: [
                                  (0, p.jsx)(et.xu, {
                                    children: t("90027"),
                                  }),
                                  (0, p.jsx)(et.xu, {
                                    children: (0, p.jsx)($.z, {
                                      variant: "unstyled",
                                      className: "new-btn",
                                      onClick: () => {
                                        F();
                                      },
                                      isDisabled: C > 5,
                                      children: t("90028"),
                                    }),
                                  }),
                                ],
                              }),
                            (0, p.jsxs)(et.xu, {
                              className: "space-y-1",
                              hidden: C <= 0,
                              children: [
                                (0, p.jsx)(et.xu, {
                                  children: t("90029"),
                                }),
                                (0, p.jsx)(ec.E, {
                                  value: C,
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, p.jsxs)(eo.m, {
                          children: [
                            (0, p.jsx)($.z, {
                              hidden: C > 0,
                              variant: "unstyled",
                              className: "new-btn",
                              mr: 3,
                              onClick: M.onClose,
                              children: N ? t("90020") : t("90008"),
                            }),
                            (0, p.jsx)($.z, {
                              hidden: !N || C > 0,
                              variant: "unstyled",
                              className: "new-btn",
                              mr: 3,
                              onClick: T,
                              children: t("90030"),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, p.jsx)("div", {
                  className:
                    "w-10 px-2 hover:cursor-pointer hover:bg-gray-300 rounded",
                  children: (0, p.jsxs)(ei.v, {
                    children: [
                      (0, p.jsx)(es.j, {
                        children: (0, p.jsx)("svg", {
                          className: "w-6 fill-gray-600",
                          viewBox: "0 0 1024 1024",
                          version: "1.1",
                          xmlns: "http://www.w3.org/2000/svg",
                          width: "32",
                          height: "32",
                          children: (0, p.jsx)("path", {
                            d: "M213.333333 640v85.333333a85.333333 85.333333 0 0 0 78.933334 85.12L298.666667 810.666667h128v85.333333H298.666667a170.666667 170.666667 0 0 1-170.666667-170.666667v-85.333333h85.333333z m554.666667-213.333333l187.733333 469.333333h-91.946666l-51.242667-128h-174.506667l-51.157333 128h-91.904L682.666667 426.666667h85.333333z m-42.666667 123.093333L672.128 682.666667h106.325333L725.333333 549.76zM341.333333 85.333333v85.333334h170.666667v298.666666H341.333333v128H256v-128H85.333333V170.666667h170.666667V85.333333h85.333333z m384 42.666667a170.666667 170.666667 0 0 1 170.666667 170.666667v85.333333h-85.333333V298.666667a85.333333 85.333333 0 0 0-85.333334-85.333334h-128V128h128zM256 256H170.666667v128h85.333333V256z m170.666667 0H341.333333v128h85.333334V256z",
                          }),
                        }),
                      }),
                      (0, p.jsxs)(em.q, {
                        w: "5rem",
                        minW: "8rem",
                        children: [
                          (0, p.jsx)(ep.s, {
                            onClick: () => R("cn"),
                            children: "简体中文",
                          }),
                          (0, p.jsx)(ep.s, {
                            onClick: () => R("en"),
                            children: "English",
                          }),
                          (0, p.jsx)(ep.s, {
                            onClick: () => R("ru"),
                            children: "Русский язык",
                          }),
                          (0, p.jsx)(ep.s, {
                            onClick: () => R("fr"),
                            children: "Fran\xe7ais",
                          }),
                          (0, p.jsx)(ep.s, {
                            onClick: () => R("es"),
                            children: "Spanish",
                          }),
                          (0, p.jsx)(ep.s, {
                            onClick: () => R("pt"),
                            children: "Portugu\xeas",
                          }),
                          (0, p.jsx)(ep.s, {
                            onClick: () => R("ja"),
                            children: "日本語",
                          }),
                          (0, p.jsx)(ep.s, {
                            onClick: () => R("cz"),
                            children: "Čeština",
                          }),
                          (0, p.jsx)(ep.s, {
                            onClick: () => R("ko"),
                            children: "한국인",
                          }),
                          (0, p.jsx)(ep.s, {
                            onClick: () => R("ar"),
                            children: "اللغة العربية",
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
          ],
        })
      );
    };
  let eK = (0, r.createContext)({});
  var eh = function (e) {
      let { children: a } = e,
        [l, u] = (0, r.useState)(""),
        [v, n] = (0, r.useState)("key"),
        [d, t] = (0, r.useState)(-1),
        [o, c] = (0, r.useState)(!0);
      return (
        (0, r.useEffect)(() => {
          -1 !== navigator.userAgent.toLowerCase().indexOf("electron")
            ? c(!1)
            : c(!0);
        }),
        (0, p.jsx)(eK.Provider, {
          value: {
            editMode: l,
            setEditMode: u,
            currentTab: v,
            setCurrentTab: n,
            selectedKeyIndex: d,
            setSelectedKeyIndex: t,
            isBrowser: o,
          },
          children: a,
        })
      );
    },
    ex = l(19476),
    eN = function () {
      let {
          currentTab: e,
          setCurrentTab: a,
          isBrowser: l,
        } = (0, r.useContext)(eK),
        { lightEffectConfig: u } = (0, r.useContext)(Q),
        v = (e) => {
          a(e);
        },
        { t: n } = Z("common"),
        d = (a, d) => {
          let t = (0, p.jsxs)(
            "div",
            {
              className: "menu-item",
              "aria-selected": e == a.name,
              onClick: () => v(a.name),
              children: [
                (0, p.jsx)(ex.E, {
                  src: a.img,
                  alt: "keyboard",
                  width: "2.5rem",
                }),
                (0, p.jsx)("div", {
                  className: "whitespace-nowrap w-fit",
                  children: n(a.lable),
                }),
              ],
            },
            d
          );
          return "light" === a.name
            ? 0 === u.length
              ? null
              : t
            : "download" !== a.name || l
            ? t
            : null;
        };
      return (0, p.jsx)("div", {
        className: "text-black px-5 py-6 pr-3 text-2xl",
        children: [
          {
            img: "images/keyboard.svg",
            name: "key",
            lable: "300",
            mode: "key",
          },
          {
            img: "images/light.svg",
            name: "light",
            lable: "301",
            mode: "light",
          },
          {
            img: "images/macro.svg",
            name: "macro",
            lable: "302",
            mode: "macro",
          },
          {
            img: "images/config.svg",
            name: "config",
            lable: "305",
            mode: "other",
          },
          {
            img: "images/download.svg",
            name: "download",
            lable: "306",
            mode: "download",
          },
        ].map((e, a) => d(e, a)),
      });
    },
    ew = l(10883),
    eM = l(3524),
    ef = l(12),
    eT = l.n(ef),
    eP = l(95782),
    eF = l(68207),
    eL = function (e) {
      let { finishEdit: a = () => {}, value: l = "" } = e,
        [u, v] = (0, eP.k)(!1),
        n = (e) => {
          a(e), v.off();
        };
      return u
        ? (0, p.jsx)(eF.chakra.form, {
            onSubmit: (e) => {
              e.preventDefault(), n(e.target.elements.editName.value);
            },
            children: (0, p.jsx)(eF.chakra.input, {
              type: "number",
              name: "editName",
              autoFocus: !0,
              onBlur: (e) => n(e.target.value),
              w: "100%",
              pl: "1.3rem",
              textAlign: "center",
              _focus: {
                outline: "none",
                backgroundColor: "transparent",
              },
              defaultValue: l,
            }),
          })
        : (0, p.jsx)(eF.chakra.div, {
            onDoubleClick: () => {
              v.on();
            },
            w: "100%",
            textAlign: "center",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            children: l,
          });
    },
    ej = function () {
      let { isOpen: e, onOpen: a, onClose: l } = (0, q.q)();
      (0, r.useRef)();
      let [u, v] = (0, r.useState)(0),
        [n, d] = (0, r.useState)([]),
        [t, o] = (0, r.useState)([]),
        [c, i] = (0, r.useState)(!1),
        [s, m] = (0, r.useState)(0),
        [y, C] = (0, r.useState)(0);
      (0, r.useRef)(0);
      let {
          connectedKeyboard: _,
          macroList: g,
          setMacroList: K,
          keyboardConfig: h,
        } = (0, r.useContext)(Q),
        [x, N] = (0, r.useState)(10),
        [w, M] = (0, r.useState)(!1),
        [f, T] = (0, r.useState)(""),
        [P, F] = (0, r.useState)([]),
        [L, j] = (0, r.useState)(!1);
      (0, r.useEffect)(() => {
        var e;
        d(g), o((null === (e = g[0]) || void 0 === e ? void 0 : e.list) || []);
      }, [g]),
        (0, r.useEffect)(() => {
          n.length &&
            window.localStorage.setItem("macro_arr", JSON.stringify(n));
        }, [n]),
        (0, r.useEffect)(() => {
          t.length &&
            window.localStorage.setItem("macro_action_list", JSON.stringify(t));
        }, [t]);
      let R = (e) => {
        o(n[e].list), C(e);
      };
      (0, r.useEffect)(() => {
        let e = (e) => {
          if ((e.preventDefault(), e instanceof KeyboardEvent))
            e.repeat ||
              o((a) => {
                let l = Math.floor(e.timeStamp);
                return D(a, e, l, w ? x : 0);
              });
          else {
            if (e.target instanceof HTMLButtonElement) {
              var a, l;
              if (
                null === (l = e.target) || void 0 === l
                  ? void 0
                  : null === (a = l.classList) || void 0 === a
                  ? void 0
                  : a.contains("btn-record")
              )
                return;
            }
            o((a) => {
              let l = Math.floor(e.timeStamp);
              return D(a, e, l, w ? x : 0);
            });
          }
        };
        return (
          (window.oncontextmenu = (e) => {
            e.preventDefault();
          }),
          c
            ? (window.document.addEventListener("keydown", e),
              window.document.addEventListener("keyup", e),
              window.document.addEventListener("mousedown", e),
              window.document.addEventListener("mouseup", e),
              window.document.addEventListener("wheel", e))
            : (window.document.removeEventListener("keydown", e),
              window.document.removeEventListener("keyup", e),
              window.document.removeEventListener("mousedown", e),
              window.document.removeEventListener("mouseup", e),
              window.document.removeEventListener("wheel", e)),
          () => {
            window.document.removeEventListener("keydown", e),
              window.document.removeEventListener("keyup", e),
              window.document.removeEventListener("mousedown", e),
              window.document.removeEventListener("mouseup", e),
              window.document.removeEventListener("wheel", e);
          }
        );
      }, [c]);
      let [I, S] = (0, r.useState)(-1),
        b = (e) => {
          S(e);
        },
        k = (e) => {
          o(e),
            d((a) =>
              a.map((a, l) =>
                l == y
                  ? {
                      ...a,
                      list: e,
                    }
                  : a
              )
            );
        },
        B = () => {
          0 != I && (k([t.splice(I, 1)[0], ...t]), S(0));
        },
        E = () => {
          if (0 != I) {
            let e = t[I - 1],
              a = t[I];
            k([...t.slice(0, I - 1), a, e, ...t.slice(I + 1)]), S(I - 1);
          }
        },
        U = () => {
          if (I != t.length - 1) {
            let e = t[I],
              a = t[I + 1];
            k([...t.slice(0, I), a, e, ...t.slice(I + 2)]), S(I + 1);
          }
        },
        W = () => {
          if (I != t.length - 1) {
            let e = t.splice(I, 1)[0];
            k([...t, e]), S(t.length);
          }
        },
        X = () => {
          t.splice(I, 1), k([...t]), S(-1);
        },
        V = () => {
          k([]), S(0);
        },
        G = () => {
          let e = A(n);
          null == _ || _.setMacroData(e);
        },
        H = () => {
          let e = new Blob([JSON.stringify(n)], {
            type: "text/plain;charset=utf-8",
          });
          eT().saveAs(e, "macro.json");
        },
        { t: z } = Z("common"),
        Y = (e, a) => {
          k(
            t.map((l, u) =>
              a == u
                ? {
                    ...l,
                    delay: Math.max(1, Math.min(1e4, parseInt(e))) || 1,
                  }
                : l
            )
          );
        };
      return (0, p.jsxs)(p.Fragment, {
        children: [
          (0, p.jsxs)("div", {
            className: "flex-1 flex w-full mb-3 gap-12 h-[calc(100vh-9rem)]",
            children: [
              (0, p.jsxs)("div", {
                className:
                  "flex flex-col w-[320px] justify-between rounded py-6 bg-lw-snuff-50",
                children: [
                  (0, p.jsxs)("div", {
                    className: "h-full",
                    children: [
                      (0, p.jsx)("div", {
                        className: "card-title py-2",
                        children: z("1000"),
                      }),
                      (0, p.jsx)("ul", {
                        className:
                          "py-2 mt-3 px-4 flex flex-col gap-2 overflow-y-auto h-[70vh] macro-list select-none",
                        children: n.map((e, a) =>
                          (0, p.jsx)(
                            "li",
                            {
                              className:
                                "py-2 px-4 flex justify-between  macro-item text-gray-800",
                              "data-select": a == y,
                              onClick: () => R(a),
                              children: (0, p.jsx)("span", {
                                children: e.name,
                              }),
                            },
                            a
                          )
                        ),
                      }),
                    ],
                  }),
                  (0, p.jsxs)("div", {
                    className: "hidden",
                    children: [
                      (0, p.jsx)("div", {
                        className: "card-title py-2",
                        children: "插入鼠标事件",
                      }),
                      (0, p.jsxs)("ul", {
                        className: "mt-3 p-3 gap-2 flex flex-col",
                        children: [
                          (0, p.jsxs)("li", {
                            className:
                              "flex py-3 px-4 bg-gradient-to-b from-[#274A71] to-[#19365D] text-white rounded",
                            children: [
                              (0, p.jsx)("div", {
                                children: "向上移动",
                              }),
                              (0, p.jsx)("div", {}),
                            ],
                          }),
                          (0, p.jsxs)("li", {
                            className:
                              "flex py-3 px-4 bg-gradient-to-b from-[#274A71] to-[#19365D] text-white rounded",
                            children: [
                              (0, p.jsx)("div", {
                                children: "向下移动",
                              }),
                              (0, p.jsx)("div", {}),
                            ],
                          }),
                          (0, p.jsxs)("li", {
                            className:
                              "flex py-3 px-4 bg-gradient-to-b from-[#274A71] to-[#19365D] text-white rounded",
                            children: [
                              (0, p.jsx)("div", {
                                children: "向左移动",
                              }),
                              (0, p.jsx)("div", {}),
                            ],
                          }),
                          (0, p.jsxs)("li", {
                            className:
                              "flex py-3 px-4 bg-gradient-to-b from-[#274A71] to-[#19365D] text-white rounded",
                            children: [
                              (0, p.jsx)("div", {
                                children: "向右移动",
                              }),
                              (0, p.jsx)("div", {}),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, p.jsxs)("div", {
                    className: "flex justify-between mt-2 px-2 pt-3 text-white",
                    children: [
                      (0, p.jsxs)("div", {
                        className: "relative w-24 hover:cursor-pointer",
                        children: [
                          (0, p.jsx)(ew.I, {
                            className:
                              "absolute top-0 left-0 z-10 opacity-0 w-14",
                            type: "file",
                            accept: ".json",
                            onChange: (e) => {
                              var a;
                              let l = new FileReader(),
                                u =
                                  null != e &&
                                  null !== (a = e.target) &&
                                  void 0 !== a &&
                                  !!a.files &&
                                  e.target.files[0];
                              u &&
                                (l.readAsText(u, "UTF-8"),
                                (l.onload = (e) => {
                                  var a, l;
                                  (null == e
                                    ? void 0
                                    : null === (a = e.target) || void 0 === a
                                    ? void 0
                                    : a.result) &&
                                    K(
                                      JSON.parse(
                                        (null == e
                                          ? void 0
                                          : null === (l = e.target) ||
                                            void 0 === l
                                          ? void 0
                                          : l.result) || "[]"
                                      )
                                    );
                                }));
                            },
                          }),
                          (0, p.jsx)($.z, {
                            className: "new-btn absolute top-0 left-0 w-24",
                            isDisabled: !!c,
                            children: z("1002"),
                          }),
                        ],
                      }),
                      (0, p.jsx)("div", {
                        children: (0, p.jsx)($.z, {
                          className: "new-btn w-24",
                          isDisabled: !!c,
                          onClick: () => {
                            H();
                          },
                          children: z("1004"),
                        }),
                      }),
                      (0, p.jsx)("div", {
                        children: (0, p.jsx)($.z, {
                          className: "new-btn w-24 !bg-green-400 !shadow-none",
                          isDisabled: !!c,
                          onClick: () => G(),
                          children: z("1003"),
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              (0, p.jsxs)("div", {
                className:
                  "flex flex-col justify-between rounded p-6 bg-lw-snuff-50",
                children: [
                  (0, p.jsx)("div", {
                    className: "flex-1 w-full h-[60vh] pb-4 overflow-y-auto",
                    children: (0, p.jsxs)("table", {
                      className: "w-full",
                      children: [
                        (0, p.jsx)("thead", {
                          className:
                            "bg-[#c8c8c8] text-black sticky top-0 w-full",
                          children: (0, p.jsxs)("tr", {
                            className: "w-full",
                            children: [
                              (0, p.jsx)("th", {
                                className: "w-1/3 py-3",
                                children: z("1005"),
                              }),
                              (0, p.jsx)("th", {
                                className: "w-1/3 py-3",
                                children: z("1006"),
                              }),
                              (0, p.jsxs)("th", {
                                className: "w-1/3 py-3",
                                children: [z("1007"), "(ms)"],
                              }),
                            ],
                          }),
                        }),
                        (0, p.jsx)("tbody", {
                          className:
                            "bg-[#d7d7d7] text-black text-center w-full action-table",
                          children:
                            null == t
                              ? void 0
                              : t.map((e, a) =>
                                  (0, p.jsxs)(
                                    "tr",
                                    {
                                      className: "h-10",
                                      "data-select": a == I,
                                      onClick: () => b(a),
                                      children: [
                                        (0, p.jsx)("td", {
                                          children: O(e.code, e.type),
                                        }),
                                        (0, p.jsx)("td", {
                                          children:
                                            1 == e.action
                                              ? z("1008")
                                              : z("1009"),
                                        }),
                                        (0, p.jsx)("td", {
                                          children: (0, p.jsx)(eL, {
                                            value: e.delay + "",
                                            finishEdit: (e) => {
                                              Y(e, a);
                                            },
                                          }),
                                        }),
                                      ],
                                    },
                                    a
                                  )
                                ),
                        }),
                      ],
                    }),
                  }),
                  (0, p.jsxs)("div", {
                    className:
                      "flex justify-between rounded px-4 pt-3  gap-6 items-center",
                    children: [
                      (0, p.jsx)("div", {
                        className: "flex",
                        children: (0, p.jsxs)($.z, {
                          className: "new-btn btn-record",
                          onClick: (e) => (
                            e.preventDefault(),
                            i(!c),
                            c
                              ? (d((e) =>
                                  e.map((e, a) =>
                                    a == y
                                      ? {
                                          ...e,
                                          list: t,
                                        }
                                      : e
                                  )
                                ),
                                j(!0))
                              : (o([]), m(Math.floor(e.timeStamp))),
                            !1
                          ),
                          onMouseDown: (e) => (e.preventDefault(), !1),
                          onMouseUp: (e) => e.preventDefault(),
                          children: [c ? z("1010") : z("1011"), " "],
                        }),
                      }),
                      (0, p.jsxs)("div", {
                        className:
                          "flex-1 flex items-center gap-4 mx-2 bg-[#a5a5a5] rounded text-white py-2 px-4",
                        children: [
                          (0, p.jsx)("div", {
                            children: (0, p.jsx)(eM.X, {
                              disabled: !!c,
                              checked: w,
                              onChange: (e) => {
                                M(e.currentTarget.checked);
                              },
                              children: z("1012"),
                            }),
                          }),
                          (0, p.jsxs)("div", {
                            children: [
                              (0, p.jsx)(ew.I, {
                                size: "xs",
                                htmlSize: 4,
                                width: "6rem",
                                disabled: !!c,
                                value: x,
                                onChange: (e) =>
                                  N(
                                    parseInt(e.currentTarget.value) > 0
                                      ? parseInt(e.currentTarget.value)
                                      : 1
                                  ),
                              }),
                              (0, p.jsx)("span", {
                                className: "pl-1",
                                children: "ms",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, p.jsxs)("div", {
                        className: "flex gap-2",
                        children: [
                          (0, p.jsx)("div", {
                            children: (0, p.jsx)($.z, {
                              className: "new-btn",
                              isDisabled: !!c,
                              onClick: () => B(),
                              children: z("1013"),
                            }),
                          }),
                          (0, p.jsx)("div", {
                            children: (0, p.jsx)($.z, {
                              className: "new-btn",
                              isDisabled: !!c,
                              onClick: () => E(),
                              children: z("1014"),
                            }),
                          }),
                          (0, p.jsx)("div", {
                            children: (0, p.jsx)($.z, {
                              className: "new-btn",
                              isDisabled: !!c,
                              onClick: () => U(),
                              children: z("1015"),
                            }),
                          }),
                          (0, p.jsx)("div", {
                            children: (0, p.jsx)($.z, {
                              className: "new-btn",
                              isDisabled: !!c,
                              onClick: () => W(),
                              children: z("1016"),
                            }),
                          }),
                          (0, p.jsx)("div", {
                            children: (0, p.jsx)($.z, {
                              className: "new-btn",
                              isDisabled: !!c,
                              onClick: () => X(),
                              children: z("1017"),
                            }),
                          }),
                          (0, p.jsx)("div", {
                            children: (0, p.jsx)($.z, {
                              className: "new-btn",
                              isDisabled: !!c,
                              onClick: () => V(),
                              children: z("1018"),
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, p.jsxs)(ea.u_, {
            isOpen: L,
            onClose: () => j(!1),
            isCentered: !0,
            children: [
              (0, p.jsx)(el.Z, {}),
              (0, p.jsxs)(eu.h, {
                children: [
                  (0, p.jsx)(ev.x, {
                    children: "NOTE",
                  }),
                  (0, p.jsxs)(ed.f, {
                    children: [z("801"), "?"],
                  }),
                  (0, p.jsxs)(eo.m, {
                    children: [
                      (0, p.jsx)($.z, {
                        variant: "ghost",
                        mr: 3,
                        onClick: () => j(!1),
                        children: z("5010"),
                      }),
                      (0, p.jsx)($.z, {
                        colorScheme: "green",
                        onClick: () => {
                          j(!1), G();
                        },
                        children: z("90008"),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    },
    eR = l(60643),
    eI = l(45008),
    eS = l(81595),
    eb = l(3146),
    eO = function () {
      return (0, p.jsx)("div", {
        children: (0, p.jsx)("span", {
          className: "text-white text-lg py-12",
          children: "未连接到设备，请点击左上角连接键盘",
        }),
      });
    };
  let ek = (0, r.createContext)({});
  var eA = function (e) {
      let { children: a } = e,
        [l, u] = (0, r.useState)([]),
        [v, n] = (0, r.useState)(),
        [d, t] = (0, r.useState)(),
        [o, c] = (0, r.useState)(-1),
        [i, s] = (0, r.useState)("#336dff"),
        [m, y] = (0, r.useState)(),
        [C, _] = (0, r.useState)(-1),
        [g, K] = (0, r.useState)(),
        [h, x] = (0, r.useState)([]),
        [N, w] = (0, r.useState)(!1),
        [M, f] = (0, r.useState)(!1);
      return (0, p.jsx)(ek.Provider, {
        value: {
          colors: l,
          changeColor: (e, a, l) => {
            u((u) =>
              u.map((u) =>
                u.col == e && u.row == a
                  ? {
                      ...u,
                      color: l,
                    }
                  : u
              )
            );
          },
          activeKey: v,
          setActiveKey: (e, a) => {
            n({
              col: e,
              row: a,
            });
          },
          isActive: !!v,
          cancelActive: () => {
            n(void 0);
          },
          lightingKey: {
            colors: l,
            changeColors: (e, a, l) => {},
            color: i,
            onChangeColor: (e) => {
              s(e);
            },
            onResetColors: () => {},
          },
          selectedKeyIndex: o,
          setSelectedKeyIndex: c,
          selectedKey: m,
          setSelectedKey: y,
          currenLightIndex: C,
          setCurrenLightIndex: _,
          keyItems: h,
          setKeyItems: x,
          currentLightMode: g,
          setCurrentLightMode: K,
          notifyOpenDlg: N,
          setNotifyOpenDlg: w,
          openComboDlg: M,
          setOpenComboDlg: f,
        },
        children: a,
      });
    },
    eD = l(85330),
    eB = l(70185),
    eE = l(3137),
    eU = l(16654),
    eW = l(50017),
    eX = l(52710),
    eV = l(41360),
    eG = l(70671),
    eH = l(23258),
    ez = l(13449),
    eZ = JSON.parse(window.__jsonMappingEZ),
    eQ = function (e) {
      let { onChange: a } = e,
        l = (0, r.useRef)(null),
        [u, v] = (0, r.useState)({
          name: "",
        }),
        n = (e) => {
          let l = {
            name: e.key.toUpperCase() + "",
            code: e.key + "",
            type: 32,
            value1: 0,
            value2: R[e.code],
            value3: 0,
          };
          v(l), a(l);
        };
      return (
        (0, r.useEffect)(() => {
          var e;
          return (
            null === (e = l.current) ||
              void 0 === e ||
              e.addEventListener("keydown", n),
            () => {
              var e;
              null === (e = l.current) ||
                void 0 === e ||
                e.removeEventListener("keydown", n);
            }
          );
        }, []),
        (0, p.jsx)(ew.I, {
          ref: l,
          value: null == u ? void 0 : u.name,
          height: "3rem",
          w: "18rem",
          className: "keyinput-box",
          readOnly: !0,
        })
      );
    };
  let eY = (e) =>
      (0, p.jsx)("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 1024 1024",
        height: "48",
        width: "48",
        ...e,
        children: (0, p.jsx)("path", {
          fill: "#dbdbdb",
          d: "M469.333 469.333v-256h85.334v256h256v85.334h-256v256h-85.334v-256h-256v-85.334z",
        }),
      }),
    eJ = (e, a) => ({
      ...e,
      new_name: a.name,
      new_type: a.type,
      new_code1: a.value1,
      new_code2: a.value2,
      new_code3: a.value3,
    });
  var eq = function (e) {
      let { selectedBtn: a, onChange: l } = e,
        { macroList: u, keyInfos: v } = (0, r.useContext)(Q),
        [n, d] = (0, r.useState)(0),
        [t, o] = (0, r.useState)(String(null == a ? void 0 : a.new_code3)),
        { t: c } = Z("common"),
        [i, s] = (0, r.useState)({}),
        [m, y] = (0, r.useState)({}),
        [C, _] = (0, r.useState)(),
        [g, K] = (0, r.useState)(),
        h = null == a ? void 0 : a.new_name.startsWith("M"),
        [x, N] = (0, r.useState)({
          new_type: 96,
          new_name: h ? (null == a ? void 0 : a.new_name) : "M0",
          new_code1: h ? (null == a ? void 0 : a.new_code1) : 0,
          new_code3: h ? (null == a ? void 0 : a.new_code3) : 0,
        }),
        w = (e) => {
          if (x) {
            let a = {
              ...x,
              new_code2: e,
            };
            N(a), l(a);
          }
        };
      (0, r.useEffect)(() => {
        M(Number(t));
      }, [t]);
      let M = (e) => {
          if (x) {
            let a = {
              ...x,
              new_code3: e,
            };
            N(a), l(a);
          }
        },
        [f, T, P] = (0, r.useMemo)(
          () =>
            96 == x.new_type
              ? [
                  null == x ? void 0 : x.new_code2,
                  null == x ? void 0 : x.new_code3,
                  null == x ? void 0 : x.new_code1,
                ]
              : [0, 0, 0],
          [x]
        ),
        F = (e) => {
          let a = eJ(i, e);
          s(a), l(a);
        },
        L = (e) => {
          K({
            lctrl:
              "lctrl" == e
                ? !(null == g ? void 0 : g.lctrl)
                : !!(null == g ? void 0 : g.lctrl),
            lalt:
              "lalt" == e
                ? !(null == g ? void 0 : g.lalt)
                : !!(null == g ? void 0 : g.lalt),
            lwin:
              "lwin" == e
                ? !(null == g ? void 0 : g.lwin)
                : !!(null == g ? void 0 : g.lwin),
            lshift:
              "lshift" == e
                ? !(null == g ? void 0 : g.lshift)
                : !!(null == g ? void 0 : g.lshift),
            rctrl:
              "rctrl" == e
                ? !(null == g ? void 0 : g.rctrl)
                : !!(null == g ? void 0 : g.rctrl),
            ralt:
              "ralt" == e
                ? !(null == g ? void 0 : g.ralt)
                : !!(null == g ? void 0 : g.ralt),
            rwin:
              "rwin" == e
                ? !(null == g ? void 0 : g.rwin)
                : !!(null == g ? void 0 : g.rwin),
            rshift:
              "rshift" == e
                ? !(null == g ? void 0 : g.rshift)
                : !!(null == g ? void 0 : g.rshift),
          });
        };
      (0, r.useEffect)(() => {
        g && C && j();
      }, [g, C]);
      let j = () => {
        let e =
            ((null == g ? void 0 : g.lalt) ? 4 : 0) +
            ((null == g ? void 0 : g.lshift) ? 2 : 0) +
            ((null == g ? void 0 : g.lwin) ? 8 : 0) +
            ((null == g ? void 0 : g.lctrl) ? 1 : 0) +
            ((null == g ? void 0 : g.ralt) ? 64 : 0) +
            ((null == g ? void 0 : g.rshift) ? 32 : 0) +
            ((null == g ? void 0 : g.rwin) ? 128 : 0) +
            ((null == g ? void 0 : g.rctrl) ? 16 : 0),
          a = [
            (null == g ? void 0 : g.lalt) ? "LALT" : "",
            (null == g ? void 0 : g.lctrl) ? "LCTRL" : "",
            (null == g ? void 0 : g.lshift) ? "LSHIFT" : "",
            (null == g ? void 0 : g.lwin) ? "LWIN" : "",
            (null == g ? void 0 : g.ralt) ? "RALT" : "",
            (null == g ? void 0 : g.rctrl) ? "RCTRL" : "",
            (null == g ? void 0 : g.rshift) ? "RSHIFT" : "",
            (null == g ? void 0 : g.rwin) ? "RWIN" : "",
            null == C ? void 0 : C.name,
          ].filter((e) => "" != e),
          u = eJ(m, {
            name: a.join("+"),
            code: a.join("+"),
            type: 32,
            value1: e,
            value2: (null == C ? void 0 : C.value2) || 0,
            value3: 0,
          });
        y(u), l(u);
      };
      return (0, p.jsxs)(eB.m, {
        w: "100%",
        index: n,
        onChange: (e) => {
          0 == e && i.new_type && l(i),
            1 == e && m.new_type && l(m),
            2 == e && x.new_type && l(x),
            d(e),
            2 == e && w(1);
        },
        children: [
          (0, p.jsxs)(eE.t, {
            gap: "1rem",
            children: [
              (0, p.jsx)(eU.O, {
                children: c("90002"),
              }),
              (0, p.jsx)(eU.O, {
                children: c("90003"),
              }),
              (0, p.jsx)(eU.O, {
                children: c("90004"),
              }),
            ],
          }),
          (0, p.jsxs)(eW.n, {
            h: "30rem",
            overflow: "auto",
            children: [
              (0, p.jsx)(eX.x, {
                children: (0, p.jsx)("ul", {
                  className: "keytabs-list",
                  children: eZ.B.p.map((e, a) =>
                    (0, p.jsxs)(
                      r.Fragment,
                      {
                        children: [
                          (0, p.jsx)("li", {
                            className: "keys-type",
                            children: c(e.langid),
                          }),
                          e.keycodes.map((e, a) =>
                            (0, p.jsx)(
                              "li",
                              {
                                "data-selected":
                                  (null == i ? void 0 : i.new_code1) ==
                                  e.value1,
                                onClick: () => F(e),
                                children: c(e.langid),
                              },
                              a
                            )
                          ),
                        ],
                      },
                      a
                    )
                  ),
                }),
              }),
              (0, p.jsx)(eX.x, {
                children: (0, p.jsxs)(et.xu, {
                  className: "bg-lw-snuff-50 rounded-lg p-3",
                  children: [
                    (0, p.jsx)(et.xu, {
                      className:
                        " font-medium border-b border-lw-snuff-200 py-1.5 px-1",
                      children: c("90009"),
                    }),
                    (0, p.jsxs)(et.xu, {
                      className: "flex flex-col items-center py-6",
                      children: [
                        (0, p.jsxs)(et.xu, {
                          className: "commbo-keys",
                          children: [
                            (0, p.jsx)(et.xu, {
                              className: "commbo-key",
                              onClick: () => L("lctrl"),
                              "data-selected": !!(null == g ? void 0 : g.lctrl),
                              children: "LCtrl",
                            }),
                            (0, p.jsx)(et.xu, {
                              className: "commbo-key",
                              onClick: () => L("lshift"),
                              "data-selected": !!(null == g
                                ? void 0
                                : g.lshift),
                              children: "LShift",
                            }),
                            (0, p.jsx)(et.xu, {
                              className: "commbo-key",
                              onClick: () => L("lalt"),
                              "data-selected": !!(null == g ? void 0 : g.lalt),
                              children: "LAlt",
                            }),
                            (0, p.jsx)(et.xu, {
                              className: "commbo-key",
                              onClick: () => L("lwin"),
                              "data-selected": !!(null == g ? void 0 : g.lwin),
                              children: "LWin",
                            }),
                            (0, p.jsx)(et.xu, {
                              className: "commbo-key",
                              onClick: () => L("rctrl"),
                              "data-selected": !!(null == g ? void 0 : g.rctrl),
                              children: "RCtrl",
                            }),
                            (0, p.jsx)(et.xu, {
                              className: "commbo-key",
                              onClick: () => L("rshift"),
                              "data-selected": !!(null == g
                                ? void 0
                                : g.rshift),
                              children: "RShift",
                            }),
                            (0, p.jsx)(et.xu, {
                              className: "commbo-key",
                              onClick: () => L("ralt"),
                              "data-selected": !!(null == g ? void 0 : g.ralt),
                              children: "RAlt",
                            }),
                            (0, p.jsx)(et.xu, {
                              className: "commbo-key",
                              onClick: () => L("rwin"),
                              "data-selected": !!(null == g ? void 0 : g.rwin),
                              children: "RWin",
                            }),
                          ],
                        }),
                        (0, p.jsx)(et.xu, {
                          className: "text-center",
                          children: (0, p.jsx)(eY, {
                            className: "w-10",
                          }),
                        }),
                        (0, p.jsx)(et.xu, {
                          className: "text-center",
                          children: (0, p.jsx)(eQ, {
                            onChange: (e) => _(e),
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, p.jsx)(eX.x, {
                children: (0, p.jsxs)(et.xu, {
                  className: "space-y-4",
                  children: [
                    (0, p.jsx)(eV.P, {
                      onChange: (e) => {
                        if (x) {
                          let a = {
                            ...x,
                            new_name: "M" + e.target.value,
                            new_type: 96,
                            new_code1: parseInt(e.target.value),
                          };
                          N(a), l(a);
                        }
                      },
                      defaultValue: (null == a ? void 0 : a.new_code1) || 0,
                      children: u.map((e, a) =>
                        (0, p.jsx)(
                          "option",
                          {
                            value: a,
                            children: e.name,
                          },
                          a
                        )
                      ),
                    }),
                    (0, p.jsx)(et.xu, {
                      className: "pt-4",
                      children: (0, p.jsxs)(eG.E, {
                        className: "flex flex-col gap-3",
                        defaultValue: "1",
                        value: t,
                        onChange: o,
                        children: [
                          (0, p.jsx)(eH.Y, {
                            value: "1",
                            children: c("80090"),
                          }),
                          (0, p.jsx)(eH.Y, {
                            value: "2",
                            children: c("80091"),
                          }),
                          (0, p.jsx)(eH.Y, {
                            value: "3",
                            children: c("80092"),
                          }),
                          (0, p.jsxs)(ez.k, {
                            gap: "1rem",
                            className: " items-center",
                            children: [
                              (0, p.jsx)(eH.Y, {
                                value: "0",
                                children: c("80093"),
                              }),
                              (0, p.jsx)(ew.I, {
                                w: "3rem",
                                size: "sm",
                                defaultValue: f || 1,
                                onChange: (e) => {
                                  w(parseInt(e.target.value));
                                },
                              }),
                              (0, p.jsx)("div", {
                                children: c("80095"),
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              }),
            ],
          }),
        ],
      });
    },
    e$ = function (e) {
      let { dlg: a, onChangeKey: l } = e,
        { keyInfos: u, setKeyInfos: v } = (0, r.useContext)(Q),
        [n, d] = (0, r.useState)(),
        [t, o] = (0, r.useState)(),
        [c, i] = (0, r.useState)(-1);
      (0, r.useEffect)(() => {
        d(u.slice(16, 19));
      }, [u]);
      let s = () => {
          l(n), a.onClose();
        },
        { t: m } = Z("common");
      return (0, p.jsx)(eD.h, {
        children: (0, p.jsxs)(ea.u_, {
          isOpen: a.isOpen,
          onClose: a.onClose,
          size: "lg",
          isCentered: !0,
          children: [
            (0, p.jsx)(el.Z, {}),
            (0, p.jsxs)(eu.h, {
              maxW: "50rem",
              children: [
                (0, p.jsx)(ev.x, {
                  className: "text-center",
                  children: m("90001"),
                }),
                (0, p.jsx)(en.o, {}),
                (0, p.jsx)(ed.f, {
                  children: (0, p.jsxs)(et.xu, {
                    className: "flex justify-between",
                    children: [
                      (0, p.jsx)(et.xu, {
                        className: "w-[26rem]",
                        children: (0, p.jsx)(eq, {
                          selectedBtn: t,
                          onChange: (e) => {
                            c > -1 &&
                              d((a) =>
                                null == a
                                  ? void 0
                                  : a.map((a, l) =>
                                      l == c
                                        ? {
                                            ...a,
                                            new_type: e.new_type,
                                            new_name: e.new_name,
                                            new_code1: e.new_code1,
                                            new_code2: e.new_code2,
                                            new_code3: e.new_code3,
                                          }
                                        : a
                                    )
                              );
                          },
                        }),
                      }),
                      (0, p.jsxs)(et.xu, {
                        className: "turn-keys",
                        w: "23rem",
                        children: [
                          (0, p.jsxs)(et.xu, {
                            className: "flex flex-col items-center",
                            children: [
                              (null == n ? void 0 : n.length) == 3
                                ? (0, p.jsx)($.z, {
                                    className: "turn-btn",
                                    variant: "unstyled",
                                    "data-selected": 0 == c,
                                    onClick: () => i(0),
                                    children: n[0].new_name
                                      ? n[0].new_name
                                      : n[0].key_name,
                                  })
                                : (0, p.jsx)(p.Fragment, {}),
                              (0, p.jsx)(et.xu, {
                                className: "knob-warper",
                                children: (0, p.jsxs)(et.xu, {
                                  className: "dene",
                                  children: [
                                    (0, p.jsx)(et.xu, {
                                      className:
                                        "absolute top-[15px] right-[130%] whitespace-nowrap",
                                      children: m("90005"),
                                    }),
                                    (0, p.jsx)(et.xu, {
                                      className: "denem",
                                      children: (0, p.jsx)(et.xu, {
                                        className: "deneme",
                                      }),
                                    }),
                                  ],
                                }),
                              }),
                            ],
                          }),
                          (0, p.jsx)(et.xu, {
                            children: (0, p.jsxs)(et.xu, {
                              className: "flex flex-col items-center",
                              children: [
                                (null == n ? void 0 : n.length) == 3
                                  ? (0, p.jsx)($.z, {
                                      className: "turn-btn",
                                      variant: "unstyled",
                                      "data-selected": 1 == c,
                                      onClick: () => i(1),
                                      children: n[1].new_name
                                        ? n[1].new_name
                                        : n[1].key_name,
                                    })
                                  : (0, p.jsx)(p.Fragment, {}),
                                (0, p.jsx)(et.xu, {
                                  className: "knob-warper",
                                  children: (0, p.jsxs)(et.xu, {
                                    className: "dene",
                                    children: [
                                      (0, p.jsx)(et.xu, {
                                        className:
                                          "absolute top-[15px] right-[130%] whitespace-nowrap",
                                        children: m("90006"),
                                      }),
                                      (0, p.jsx)(et.xu, {
                                        className: "denem",
                                        children: (0, p.jsx)(et.xu, {
                                          className: "deneme",
                                        }),
                                      }),
                                    ],
                                  }),
                                }),
                              ],
                            }),
                          }),
                          (0, p.jsx)(et.xu, {
                            children: (0, p.jsxs)(et.xu, {
                              className: "flex flex-col items-center",
                              children: [
                                (null == n ? void 0 : n.length) == 3
                                  ? (0, p.jsx)($.z, {
                                      className: "turn-btn",
                                      variant: "unstyled",
                                      "data-selected": 2 == c,
                                      onClick: () => i(2),
                                      children: n[2].new_name
                                        ? n[2].new_name
                                        : n[2].key_name,
                                    })
                                  : (0, p.jsx)(p.Fragment, {}),
                                (0, p.jsx)(et.xu, {
                                  className: "knob-warper",
                                  children: (0, p.jsxs)(et.xu, {
                                    className: "dene",
                                    children: [
                                      (0, p.jsx)(et.xu, {
                                        className:
                                          "absolute top-[15px] right-[130%] whitespace-nowrap",
                                        children: m("90007"),
                                      }),
                                      (0, p.jsx)(et.xu, {
                                        className: "denem",
                                        children: (0, p.jsx)(et.xu, {
                                          className: "deneme",
                                        }),
                                      }),
                                    ],
                                  }),
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                (0, p.jsx)(eo.m, {
                  children: (0, p.jsx)($.z, {
                    variant: "unstyled",
                    className: "new-btn",
                    mr: 3,
                    onClick: () => {
                      s();
                    },
                    children: m("90010"),
                  }),
                }),
              ],
            }),
          ],
        }),
      });
    },
    e0 = l(67084),
    e2 = function (e) {
      let { dlg: a, keyInfo: l, onChangeKey: u } = e,
        [v, n] = (0, r.useState)(l),
        { t: d } = Z("common"),
        t = () => {
          u([v]), a.onClose();
        };
      return (0, p.jsx)(eD.h, {
        children: (0, p.jsxs)(ea.u_, {
          isOpen: a.isOpen,
          onClose: a.onClose,
          size: "lg",
          isCentered: !0,
          children: [
            (0, p.jsx)(el.Z, {}),
            (0, p.jsxs)(eu.h, {
              maxW: "50rem",
              opacity: 0.5,
              children: [
                (0, p.jsx)(ev.x, {
                  children: (0, p.jsxs)(eR.r, {
                    templateColumns: "1fr 10rem 1fr",
                    children: [
                      (0, p.jsx)(e0.P, {
                        children: (0, p.jsx)("span", {
                          className:
                            "border border-gray-500 rounded-md px-3 py-2",
                          children: v.new_name ? v.new_name : v.key_name,
                        }),
                      }),
                      (0, p.jsx)(e0.P, {
                        textAlign: "center",
                        children: d("90001"),
                      }),
                      (0, p.jsx)(e0.P, {}),
                    ],
                  }),
                }),
                (0, p.jsx)(en.o, {}),
                (0, p.jsx)(ed.f, {
                  children: (0, p.jsx)(et.xu, {
                    className: "flex justify-between",
                    w: "45rem",
                    children: (0, p.jsx)(eq, {
                      selectedBtn: v,
                      onChange: (e) => {
                        n((a) => ({
                          ...a,
                          new_type: e.new_type,
                          new_name: e.new_name,
                          new_code1: e.new_code1,
                          new_code2: e.new_code2,
                          new_code3: e.new_code3,
                        }));
                      },
                    }),
                  }),
                }),
                (0, p.jsx)(eo.m, {
                  children: (0, p.jsx)($.z, {
                    variant: "unstyled",
                    className: "new-btn",
                    mr: 3,
                    onClick: () => t(),
                    children: d("90010"),
                  }),
                }),
              ],
            }),
          ],
        }),
      });
    };
  function e3() {
    let e = (0, eI._)([
      "\n            --var-key-scale: ",
      ";\n            --var-key-width: ",
      "px;\n            --var-key-height: ",
      "px;\n            --var-key-left: ",
      "px;\n            --var-key-top: ",
      "px;\n        ",
    ]);
    return (
      (e3 = function () {
        return e;
      }),
      e
    );
  }
  function e1() {
    let e = (0, eI._)([
      "\n                    --bgcolor: ",
      ";\n                    --bdcolor: ",
      ";\n                    --hover-bgcolor: ",
      ";\n                ",
    ]);
    return (
      (e1 = function () {
        return e;
      }),
      e
    );
  }
  function e6() {
    let e = (0, eI._)([
      "\n                    --var-content-font-size: ",
      ";\n                    --var-content-font-weight: ",
      ";\n                    --var-content-align-items: ",
      ";\n                    height: calc(var(--var-key-scale)*var(--var-key-height) - 15px);    \n                ",
    ]);
    return (
      (e6 = function () {
        return e;
      }),
      e
    );
  }
  var e5 = function (e) {
    var a, l, u;
    let { scale: v, keyItem: n, keyIndex: d } = e,
      {
        selectedKey: t,
        setSelectedKey: o,
        lightingKey: i,
        selectedKeyIndex: s,
        setSelectedKeyIndex: m,
        currentLightMode: p,
        setNotifyOpenDlg: y,
        setOpenComboDlg: C,
      } = (0, r.useContext)(ek),
      { color: _, onChangeColor: g } = i,
      [K, h] = (0, r.useState)(!1),
      {
        connectedKeyboard: x,
        currentLayer: N,
        setKeyInfos: w,
        currentLightEffect: M,
        keyInfos: f,
        updateKeyInfo: T,
        updateKeyInfoColor: P,
      } = (0, r.useContext)(Q),
      { currentTab: F } = (0, r.useContext)(eK),
      L = (0, q.q)(),
      j = (0, r.useMemo)(() => (null == M ? void 0 : M.name) == "custom", [M]),
      R = () => {
        P(_, n.index);
      },
      I = () => {
        g(n.color);
      },
      S = () => {
        o(n), m(n.index);
      },
      b = () => {
        "light" == F && j && R(), "key" == F && S();
      },
      O = () => {
        "light" == F && I(), "key" == F && (m(n.index), L.onOpen());
      },
      k = (e) => {
        e.map((e) => {
          f[e.key_index] = e;
        }),
          w([...f]),
          null == x || x.setKeyInfos([...f], N, s);
      },
      { t: A } = Z("common");
    return (0, eS.BX)(et.xu, {
      className: "absolute key-wrapper select-none overflow-hidden break-all",
      draggable: !1,
      onDrop: (e) => {
        if ("key" == F) {
          e.preventDefault();
          let a = JSON.parse(e.dataTransfer.getData("keyCode"));
          a.type == c.MouseMove
            ? (m(n.index), y(!0))
            : a.type == c.CustomCombination
            ? (m(n.index), C(!0))
            : T(a, n.index);
        }
      },
      onDragOver: (e) => {
        e.preventDefault();
      },
      css: (0, eb.iv)(e3(), v, n.w, n.h, n.x, n.y),
      onClick: () => b(),
      onContextMenu: (e) => (e.preventDefault(), O()),
      "aria-selected": s == n.index && "key" == F,
      "data-index": n.index,
      opacity: 101 == n.state ? 0 : 1,
      children: [
        (0, eS.BX)(et.xu, {
          className: "relative keycap",
          children: [
            (0, eS.tZ)("div", {
              className: "keycap-select-bg",
              "data-index": n.index,
              "aria-selected": s == n.index,
            }),
            (0, eS.tZ)(ee.u, {
              label: (0, eS.BX)("div", {
                className: "p-2 font-bold text-base",
                children: [
                  (0, eS.BX)("div", {
                    children: [A("202"), "：", null == n ? void 0 : n.key_name],
                  }),
                  (0, eS.BX)("div", {
                    children: [A("203"), "：", null == n ? void 0 : n.new_name],
                  }),
                ],
              }),
              placement: "top",
              bg: "#0ea5e9",
              borderRadius: "4px",
              hasArrow: !0,
              isDisabled: "key" != F || 1 != n.state,
              children: (0, eS.BX)("div", {
                className: "keycap-bg",
                children: [
                  (0, eS.tZ)("div", {
                    className: "key-color",
                    css: (0, eb.iv)(
                      e1(),
                      ((null == n ? void 0 : n.color) || "#ff00bf00") + "b3",
                      ((null == n ? void 0 : n.color) || "#ff00bf00") + "ff",
                      ((null == n ? void 0 : n.color) || "#ff000f00") + "80"
                    ),
                    "data-index": n.index,
                    hidden: "light" != F || !j,
                  }),
                  (0, eS.tZ)("div", {
                    className: "key-content hover:cursor-pointer",
                    css: (0, eb.iv)(
                      e6(),
                      (null == n
                        ? void 0
                        : null === (a = n.name) || void 0 === a
                        ? void 0
                        : a.length) === 1
                        ? "calc((".concat(v, " * 1.2))vw)")
                        : "calc((".concat(v, " * 0.7))vw)"),
                      (null == n
                        ? void 0
                        : null === (l = n.name) || void 0 === l
                        ? void 0
                        : l.length) == 1
                        ? "calc(".concat(v, " * 600))")
                        : "calc(".concat(v, " * 500))"),
                      (null == n
                        ? void 0
                        : null === (u = n.name) || void 0 === u
                        ? void 0
                        : u.length) == 1
                        ? "start"
                        : "center"
                    ),
                    "data-index": n.index,
                    children: (0, eS.tZ)("span", {
                      children: null == n ? void 0 : n.name,
                    }),
                  }),
                ],
              }),
            }),
          ],
        }),
        L.isOpen
          ? 101 == n.state
            ? (0, eS.tZ)(e$, {
                dlg: L,
                onChangeKey: k,
              })
            : (0, eS.tZ)(e2, {
                onChangeKey: k,
                dlg: L,
                keyInfo: f[n.index],
              })
          : (0, eS.tZ)(eS.HY, {}),
      ],
    });
  };
  function e8() {
    let e = (0, eI._)([
      "\n                        --var-kb-height: ",
      "px;\n                        --var-kb-width: ",
      "px;\n                    ",
    ]);
    return (
      (e8 = function () {
        return e;
      }),
      e
    );
  }
  var e4 = function () {
      var e, a, l;
      let u = (0, r.useRef)(null),
        [v, n] = (0, r.useState)(),
        [d, t] = (0, r.useState)(1),
        {
          connectedKeyboard: o,
          currentLayer: c,
          keyboardLayout: i,
          keyInfos: s,
        } = (0, r.useContext)(Q),
        { currentTab: m } = (0, r.useContext)(eK),
        { keyItems: p, setKeyItems: y } = (0, r.useContext)(ek),
        [C, _] = (0, r.useState)(0),
        [g, K] = (0, r.useState)(),
        [h, x] = (0, r.useState)({
          pl: 0,
          pt: 0,
          w: 0,
          h: 0,
        });
      (0, r.useEffect)(() => {
        u.current && i && N();
      }, [u, i, m]);
      let N = () => {
        if (!u.current) return;
        let e = u.current.getBoundingClientRect();
        if (null == i ? void 0 : i.layouts) {
          let { width: a, height: l } = i.layouts,
            u = e.width,
            v = e.height;
          if (i.layouts.device_file) {
            let {
                bg_w: d,
                bg_h: o,
                bg_left: c,
                bg_top: s,
                bg_right: m,
                bg_bottom: p,
              } = i.layouts,
              r = w(d, o, e.width, e.height);
            x({
              pl: c * r.scale,
              pt: s * r.scale,
              w: r.width,
              h: r.height,
            });
            let y = w(
              a,
              l,
              (u = (d - c - m) * r.scale),
              (v = (o - s - p) * r.scale)
            );
            n({
              width: y.width,
              height: y.height,
            }),
              t(y.scale);
          } else {
            let e = w(a, l, u, v);
            x({
              pl: 0,
              pt: 0,
              w: e.width,
              h: e.height,
            }),
              n({
                width: e.width,
                height: e.height,
              }),
              t(e.scale);
          }
        }
      };
      (0, r.useEffect)(
        () => (
          window.addEventListener("resize", N),
          () => {
            window.removeEventListener("resize", N);
          }
        ),
        []
      );
      let w = (e, a, l, u) => {
          let v = e / a;
          return v > l / u
            ? {
                width: l,
                height: Math.round(l / v),
                scale: l / e,
              }
            : {
                width: Math.round(u * v),
                height: u,
                scale: u / a,
              };
        },
        [M, f] = (0, r.useState)();
      return (
        (0, r.useEffect)(() => {
          i
            ? y(
                i.layouts.keys.map((e) => {
                  let a = s[e.index];
                  return a
                    ? {
                        ...e,
                        name: a.new_name,
                        type: a.new_type,
                        code: a.new_code1,
                        ...a,
                      }
                    : e;
                })
              )
            : y([]);
        }, [i, s]),
        (0, eS.tZ)(et.xu, {
          className: "bg-lw-snuff-50 flex-1 rounded p-4 h-full",
          minW: "900px",
          minH: "340px",
          children: (0, eS.tZ)(et.xu, {
            className: "w-full h-full flex flex-col justify-center",
            ref: u,
            children: (0, eS.tZ)(et.xu, {
              className: "kb_bg mx-auto bg-contain bg-no-repeat bg-center",
              pl: h.pl + "px",
              pt: h.pt + "px",
              w: h.w + "px",
              h: h.h + "px",
              bgImage:
                (null == i
                  ? void 0
                  : null === (e = i.layouts) || void 0 === e
                  ? void 0
                  : e.device_file) == ""
                  ? "none"
                  : "url(".concat(
                      null == i
                        ? void 0
                        : null === (a = i.layouts) || void 0 === a
                        ? void 0
                        : a.device_file,
                      ")"
                    ),
              border: (
                null == i
                  ? void 0
                  : null === (l = i.layouts) || void 0 === l
                  ? void 0
                  : l.device_file
              )
                ? "none"
                : "1px solid #999",
              borderRadius: "5px",
              children: (0, eS.tZ)("div", {
                className: "flex keyboard flex-1",
                children: o
                  ? (0, eS.tZ)("div", {
                      css: (0, eb.iv)(
                        e8(),
                        (null == v ? void 0 : v.height) || 0,
                        (null == v ? void 0 : v.width) || 0
                      ),
                      className: "flex flex-col justify-center",
                      children: (0, eS.tZ)("div", {
                        className: "keyboard-bg-outer-wrapper ",
                        children: (0, eS.tZ)("div", {
                          className: "keyboard-bg-inner-wrapper relative",
                          children:
                            null == p
                              ? void 0
                              : p.map((e, a) =>
                                  201 == e.state
                                    ? (0, eS.tZ)(eS.HY, {})
                                    : (0, eS.tZ)(
                                        e5,
                                        {
                                          scale: d,
                                          keyItem: e,
                                          keyIndex: a,
                                        },
                                        a
                                      )
                                ),
                        }),
                      }),
                    })
                  : (0, eS.tZ)(eO, {}),
              }),
            }),
          }),
        })
      );
    },
    e7 = l(98052),
    e9 = l(62783),
    ae = l(37280),
    aa = l(23039),
    al = l(28567),
    au = l(87655),
    av = l(41536),
    an = function () {
      let { lightingKey: e } = (0, r.useContext)(ek),
        { color: a, onChangeColor: l, onResetColors: u } = e,
        {
          connectedKeyboard: v,
          keyboardLayout: n,
          lightConfig: d,
          setLightConfig: t,
          lightEffectConfig: o,
          currentLightEffect: c,
          setCurrentLightEffect: i,
        } = (0, r.useContext)(Q),
        [s, m] = (0, r.useState)({
          top: 0,
          right: 0,
          buttom: 0,
          left: 0,
        }),
        y = (e) => {
          let a = {
            type: 1,
            mode: (null == c ? void 0 : c.value) || 0,
            brightness: C,
            speed: g,
            direction:
              (null == c ? void 0 : c.direction) == 3
                ? e.left
                  ? 0
                  : 1
                : e.left || e.top
                ? 0
                : 1,
            color: h ? 1 : 0,
            h: Math.floor((M.h / 360) * 255),
            s: Math.floor((M.s / 100) * 255),
            v: Math.floor((M.v / 100) * 255),
          };
          m(e), null == v || v.setLightConfig(a);
        },
        [C, _] = (0, r.useState)(3),
        [g, K] = (0, r.useState)(1),
        [h, x] = (0, r.useState)(!1),
        [N, w] = (0, r.useState)(-1);
      (0, r.useEffect)(() => {
        d &&
          o &&
          (_(d.brightness),
          K(d.speed),
          x(!!d.color),
          l(
            (0, al.A)({
              h: d.h,
              s: d.s,
              v: d.v,
              a: 1,
            })
          ),
          i(o.find((e) => e.value == d.mode)));
      }, [d, o]);
      let M = (0, r.useMemo)(() => (0, al.HW)(a), [a]),
        f = async (e) => {
          t(
            await (null == v
              ? void 0
              : v.setLightEffectConfig(null == e ? void 0 : e.value))
          );
        },
        T = (e) => {
          let a = {
            type: 1,
            mode: (null == c ? void 0 : c.value) || 0,
            brightness: e,
            speed: g,
            direction:
              (null == c ? void 0 : c.direction) == 3
                ? s.left
                  ? 0
                  : 1
                : s.left || s.top
                ? 0
                : 1,
            color: h ? 1 : 0,
            h: Math.floor((M.h / 360) * 255),
            s: Math.floor((M.s / 100) * 255),
            v: Math.floor((M.v / 100) * 255),
          };
          null == v || v.setLightConfig(a);
        },
        P = (e) => {
          let a = {
            type: 1,
            mode: (null == c ? void 0 : c.value) || 0,
            brightness: C,
            speed: e,
            direction:
              (null == c ? void 0 : c.direction) == 3
                ? s.left
                  ? 0
                  : 1
                : s.left || s.top
                ? 0
                : 1,
            color: h ? 1 : 0,
            h: Math.floor((M.h / 360) * 255),
            s: Math.floor((M.s / 100) * 255),
            v: Math.floor((M.v / 100) * 255),
          };
          null == v || v.setLightConfig(a);
        },
        F = (e) => {
          let a = {
            type: 1,
            mode: (null == c ? void 0 : c.value) || 0,
            brightness: C,
            speed: g,
            direction:
              (null == c ? void 0 : c.direction) == 3
                ? s.left
                  ? 0
                  : 1
                : s.left || s.top
                ? 0
                : 1,
            color: e ? 1 : 0,
            h: Math.floor((M.h / 360) * 255),
            s: Math.floor((M.s / 100) * 255),
            v: Math.floor((M.v / 100) * 255),
          };
          x(e), null == v || v.setLightConfig(a);
        },
        L = (e) => {
          if (i && (null == c ? void 0 : c.name) != "custom") {
            let a = {
              type: 1,
              mode: (null == c ? void 0 : c.value) || 0,
              brightness: C,
              speed: g,
              direction:
                (null == c ? void 0 : c.direction) == 3
                  ? s.left
                    ? 0
                    : 1
                  : s.left || s.top
                  ? 0
                  : 1,
              color: h ? 1 : 0,
              h: Math.floor((e.h / 360) * 255),
              s: Math.floor((e.s / 100) * 255),
              v: Math.floor((e.v / 100) * 255),
            };
            null == v || v.setLightConfig(a);
          }
        },
        { t: j } = Z("common");
      return (0, p.jsxs)("div", {
        className: "flex gap-2",
        children: [
          (0, p.jsx)("div", {
            className: "py-3 bg-lw-snuff-50 rounded",
            children: (0, p.jsxs)("div", {
              className: "flex w-full",
              children: [
                (0, p.jsxs)("div", {
                  className: "w-[30rem]",
                  children: [
                    (0, p.jsx)("h2", {
                      className: "py-2 card-title",
                      children: j("900"),
                    }),
                    (0, p.jsx)("ul", {
                      className:
                        "flex flex-wrap px-6 my-6 gap-3 rgb-light-select overflow-y-auto h-[calc(40vh-8rem)] content-start",
                      children:
                        null == o
                          ? void 0
                          : o.map((e, a) =>
                              (0, p.jsx)(
                                "li",
                                {
                                  onClick: () => {
                                    f(e);
                                  },
                                  className: "gray-btn",
                                  "aria-selected":
                                    (null == c ? void 0 : c.value) == e.value,
                                  children: (0, p.jsx)("span", {
                                    children: j(e.lang),
                                  }),
                                },
                                a
                              )
                            ),
                    }),
                  ],
                }),
                (0, p.jsxs)("div", {
                  className: "px-12 py-2 w-[30rem] text-black",
                  children: [
                    (0, p.jsxs)("div", {
                      className:
                        "grid grid-cols-[25%_50%_20%] items-center h-[40px]",
                      hidden: !(null == c ? void 0 : c.color),
                      children: [
                        (0, p.jsx)("div", {
                          children: j("901"),
                        }),
                        (0, p.jsx)("div", {
                          className: "mt-2",
                          children: (0, p.jsx)(eM.X, {
                            border: "gray",
                            isChecked: h,
                            onChange: (e) => {
                              F(e.target.checked);
                            },
                          }),
                        }),
                        (0, p.jsx)("div", {}),
                      ],
                    }),
                    (0, p.jsxs)("div", {
                      className:
                        "grid grid-cols-[25%_50%_20%] items-center h-[40px]",
                      hidden: !(null == c ? void 0 : c.brightness),
                      children: [
                        (0, p.jsx)("div", {
                          children: j("902"),
                        }),
                        (0, p.jsx)("div", {
                          children: (0, p.jsxs)(e7.iR, {
                            "aria-label": "light-setting",
                            value: C,
                            min: 0,
                            max: 4,
                            onChange: (e) => {
                              _(e);
                            },
                            onChangeEnd: (e) => {
                              T(e);
                            },
                            children: [
                              (0, p.jsx)(e7.Uj, {
                                bg: "gray",
                                children: (0, p.jsx)(e7.Ms, {}),
                              }),
                              (0, p.jsx)(e7.gs, {}),
                            ],
                          }),
                        }),
                        (0, p.jsx)("div", {
                          className: "pl-8",
                          children: C,
                        }),
                      ],
                    }),
                    (0, p.jsxs)("div", {
                      className:
                        "grid grid-cols-[25%_50%_20%] items-center h-[40px]",
                      hidden: !(null == c ? void 0 : c.speed),
                      children: [
                        (0, p.jsx)("div", {
                          children: j("903"),
                        }),
                        (0, p.jsx)("div", {
                          children: (0, p.jsxs)(e7.iR, {
                            "aria-label": "speed-setting",
                            value: g,
                            min: 0,
                            max: 2,
                            onChange: (e) => {
                              K(e);
                            },
                            onChangeEnd: (e) => {
                              P(e);
                            },
                            children: [
                              (0, p.jsx)(e7.Uj, {
                                bg: "gray",
                                children: (0, p.jsx)(e7.Ms, {}),
                              }),
                              (0, p.jsx)(e7.gs, {}),
                            ],
                          }),
                        }),
                        (0, p.jsx)("div", {
                          className: "pl-8",
                          children: g,
                        }),
                      ],
                    }),
                    (0, p.jsxs)("div", {
                      className: "grid grid-cols-[20%_50%_20%] items-center",
                      hidden: !0,
                      children: [
                        (0, p.jsx)("div", {
                          className: "mt-4",
                          children: "方向",
                        }),
                        (0, p.jsxs)("div", {
                          className: "grid grid-cols-3 grid-rows-3 gap-1 mt-4",
                          children: [
                            (0, p.jsx)("div", {}),
                            (0, p.jsx)(et.xu, {
                              children: (0, p.jsx)(et.xu, {
                                hidden: (null == c ? void 0 : c.direction) == 1,
                                className: "arrow",
                                "aria-selected": 1 == s.top,
                                onClick: () => {
                                  -1 != s.top &&
                                    y({
                                      top: 1,
                                      buttom:
                                        (null == c ? void 0 : c.direction) == 3
                                          ? 1
                                          : 0,
                                      left: 0,
                                      right: 0,
                                    });
                                },
                                children: "上",
                              }),
                            }),
                            (0, p.jsx)("div", {}),
                            (0, p.jsx)(et.xu, {
                              children: (0, p.jsx)(et.xu, {
                                hidden: (null == c ? void 0 : c.direction) == 2,
                                className: "arrow",
                                "aria-selected": 1 == s.left,
                                onClick: () => {
                                  -1 != s.left &&
                                    y({
                                      left: 1,
                                      right:
                                        (null == c ? void 0 : c.direction) == 3
                                          ? 1
                                          : 0,
                                      top: 0,
                                      buttom: 0,
                                    });
                                },
                                children: "左",
                              }),
                            }),
                            (0, p.jsx)("div", {}),
                            (0, p.jsx)(et.xu, {
                              children: (0, p.jsx)(et.xu, {
                                hidden: (null == c ? void 0 : c.direction) == 2,
                                className: "arrow",
                                "aria-disabled": -1 == s.right,
                                "aria-selected": 1 == s.right,
                                onClick: () => {
                                  -1 != s.right &&
                                    y({
                                      right: 1,
                                      left:
                                        (null == c ? void 0 : c.direction) == 3
                                          ? 1
                                          : 0,
                                      top: 0,
                                      buttom: 0,
                                    });
                                },
                                children: "右",
                              }),
                            }),
                            (0, p.jsx)("div", {}),
                            (0, p.jsx)(et.xu, {
                              children: (0, p.jsx)(et.xu, {
                                hidden: (null == c ? void 0 : c.direction) == 1,
                                className: "arrow",
                                "aria-disabled": -1 == s.buttom,
                                "aria-selected": 1 == s.buttom,
                                onClick: () => {
                                  -1 != s.buttom &&
                                    y({
                                      buttom: 1,
                                      top:
                                        (null == c ? void 0 : c.direction) == 3
                                          ? 1
                                          : 0,
                                      left: 0,
                                      right: 0,
                                    });
                                },
                                children: "下",
                              }),
                            }),
                            (0, p.jsx)("div", {}),
                          ],
                        }),
                        (0, p.jsx)("div", {}),
                      ],
                    }),
                    (0, p.jsxs)("div", {
                      className: "hidden",
                      children: [
                        (0, p.jsx)("div", {
                          children: "预设",
                        }),
                        (0, p.jsx)("div", {
                          className: "w-40",
                          children: (0, p.jsxs)(eV.P, {
                            placeholder: "预设方案",
                            color: "WhiteText",
                            className: "font-medium",
                            onChange: (e) => u(e),
                            children: [
                              (0, p.jsx)("option", {
                                value: "caihong",
                                children: "彩虹",
                              }),
                              (0, p.jsx)("option", {
                                value: "hailang",
                                children: "海浪",
                              }),
                              (0, p.jsx)("option", {
                                value: "lianyu",
                                children: "炼狱",
                              }),
                              (0, p.jsx)("option", {
                                value: "maiami",
                                children: "迈阿密",
                              }),
                              (0, p.jsx)("option", {
                                value: "xiari",
                                children: "夏日微风",
                              }),
                              (0, p.jsx)("option", {
                                value: "jiaoliu",
                                children: "交流发电机",
                              }),
                              (0, p.jsx)("option", {
                                value: "niantu",
                                children: "黏土",
                              }),
                              (0, p.jsx)("option", {
                                value: "lekker",
                                children: "Lekker",
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
          (0, p.jsx)("div", {
            className:
              "py-3 bg-lw-snuff-50 min-h-[300px] rounded flex-1 color-panle",
            "aria-hidden":
              ((null == c ? void 0 : c.color) && !h) ||
              !(null == c ? void 0 : c.palette),
            children: (0, p.jsxs)("div", {
              className: "w-[25rem]",
              children: [
                (0, p.jsx)("h2", {
                  className: "py-2 card-title",
                  children: j("904"),
                }),
                (0, p.jsxs)("div", {
                  className:
                    "mt-6 px-12 overflow-y-scroll max-h-[calc(50vh-14rem)] min-h-[270px]",
                  children: [
                    (0, p.jsxs)("div", {
                      className: "flex gap-4 w-72 mb-4 text-lg font-medium",
                      children: [
                        (0, p.jsx)(au.Z, {
                          value: a,
                          style: {
                            width: 72,
                            textAlign: "center",
                            alignItems: "flex-start",
                          },
                          inputStyle: {
                            backgroundColor: a,
                            textAlign: "center",
                          },
                          onChange: (e, a) => {
                            let u = (0, al.$_)(a);
                            l(u.hex), L(u.hsva);
                          },
                        }),
                        (0, p.jsx)(aa.Z, {
                          aProps: !1,
                          hsva: M,
                          onChange: (e) => {
                            l(e.hex), L(e.hsva);
                          },
                          style: {
                            width: 120,
                            fontSize: "14px",
                          },
                          placement: "left",
                        }),
                      ],
                    }),
                    (0, p.jsx)(et.xu, {
                      w: 140,
                      margin: "0 auto",
                      children: (0, p.jsx)(e9.Z, {
                        color: M,
                        onChange: (e) => {
                          l(e.hex), L(e.hsva);
                        },
                        width: 140,
                        height: 140,
                        style: {
                          textAlign: "center",
                        },
                      }),
                    }),
                    (0, p.jsx)(ae.Z, {
                      hsva: M,
                      onChange: (e) => {
                        l(
                          (0, al.A)({
                            ...M,
                            ...e,
                          })
                        ),
                          L(e);
                      },
                      style: {
                        marginTop: "1rem",
                        height: "20px",
                        borderRadius: "5px",
                      },
                      pointerProps: {
                        fillProps: {
                          style: {
                            height: "20px",
                            width: "20px",
                          },
                        },
                      },
                      bgProps: {
                        style: {
                          borderRadius: "4px",
                        },
                      },
                    }),
                    (0, p.jsx)(av.Z, {
                      colors: [
                        "#F44E3B",
                        "#00fe2f",
                        "#1481fe",
                        "#1481fe",
                        "#080cfe",
                        "#fe00e9",
                        "#fe2408",
                      ],
                      color: a,
                      rectProps: {
                        style: {
                          display: "flex",
                          height: "1.6rem",
                          width: "1.6rem",
                          marginTop: ".8rem",
                          borderRadius: "9999px",
                          alignItems: "center",
                          justifyContent: "center",
                        },
                      },
                      onChange: (e) => {
                        l(() => (0, al.A)(e)), L(e);
                      },
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      });
    },
    ad = JSON.parse(window.__jsonMappingAD),
    at = JSON.parse(window.__jsonMappingAT),
    ao = JSON.parse(window.__jsonMappingAO),
    ac = JSON.parse(window.__jsonMappingAC),
    ai = JSON.parse(window.__jsonMappingAI),
    as = JSON.parse(window.__jsonMappingAS),
    am = JSON.parse(window.__jsonMappingAM),
    ap = JSON.parse(window.__jsonMappingAP),
    ar = JSON.parse(window.__jsonMappingAR),
    ay = JSON.parse(window.__jsonMappingAY),
    aC = l(92579);
  function a_() {
    let e = (0, eI._)(["\n            --width: ", " px;\n        "]);
    return (
      (a_ = function () {
        return e;
      }),
      e
    );
  }
  var ag = function (e) {
      let { keys: a } = e,
        l = (0, r.useRef)(null),
        { layouts: u, matrix: v } = aC,
        { selectedKeyIndex: n } = (0, r.useContext)(ek),
        { updateKeyInfo: d } = (0, r.useContext)(Q),
        { currentTab: t } = (0, r.useContext)(eK),
        [o, c] = (0, r.useState)({
          width: 0,
          height: 0,
        }),
        [i, s] = (0, r.useState)(1),
        m = (0, r.useMemo)(
          () =>
            u.keys.map((e) => {
              let l = a[e.row * v.cols + e.col] || {
                name: "",
                code: "",
                shortName: "",
              };
              return {
                ...e,
                ...l,
              };
            }),
          [a, v]
        );
      (0, r.useEffect)(() => {
        if (l) {
          var e;
          let a =
              null === (e = l.current) || void 0 === e
                ? void 0
                : e.getBoundingClientRect(),
            { height: v, width: n } = u,
            d = (null == a ? void 0 : a.width) || 1400,
            t = (null == a ? void 0 : a.height) || 330;
          a &&
            (d / t < n / v
              ? (c({
                  width: d,
                  height: (d * v) / n,
                }),
                s(d / n))
              : (c({
                  width: (t * n) / v,
                  height: t,
                }),
                s(t / v)));
        }
      }, [t, l, u]);
      let p = (e) => {
        let a = e.target.dataset.index;
        e.dataTransfer.setData("keyCode", JSON.stringify(m[a]));
      };
      return (0, eS.tZ)("div", {
        ref: l,
        css: (0, eb.iv)(a_(), o.width),
        className: "relative  h-[330px] overflow-auto",
        children: m.map((e, a) =>
          (0, eS.tZ)(
            et.xu,
            {
              className: "absolute",
              w: "".concat(i * e.w, "px"),
              h: "".concat(i * e.h, "px"),
              left: "".concat(i * e.x, "px"),
              top: "".concat(i * e.y, "px"),
              p: "1px",
              children: (0, eS.tZ)("div", {
                className:
                  "new-key-btn text-center break-words border-gray-500 bg-gray-200 h-full w-full text-xs",
                draggable: "true",
                onDragStart: p,
                "data-index": a,
                onClick: () => d(e, n),
                children: e.name,
              }),
            },
            a
          )
        ),
      });
    },
    aK = l(12125),
    ah = l(4464),
    ax = function (e) {
      let a,
        l,
        { dlg: u, selectedKeyIndex: v, onChangeKey: n } = e,
        { keyInfos: d } = (0, r.useContext)(Q),
        [t, o] = (0, r.useState)(d[v]),
        { t: i } = Z("common"),
        s = {
          up: 0,
          down: 0,
          left: 0,
          right: 0,
        };
      t.new_type == c.MouseMove &&
        ((l = ((7 & t.new_code1) << 8) | t.new_code3),
        (a = ((112 & t.new_code1) << 8) | t.new_code2),
        128 & t.new_code1 ? (s.left = a) : (s.right = a),
        8 & t.new_code1 ? (s.up = l) : (s.down = l));
      let [m, y] = (0, r.useState)(s),
        C = {
          new_code1: 0,
          new_code2: 0,
          new_code3: 0,
        },
        _ = () => {
          0 != m.up
            ? ((C.new_code3 = 255 & m.up),
              (C.new_code1 |= (m.up >> 8) & 7),
              (C.new_code1 |= 8))
            : 0 != m.down &&
              ((C.new_code3 = 255 & m.down),
              (C.new_code1 |= (m.down >> 8) & 7)),
            0 != m.left
              ? ((C.new_code2 = 255 & m.left),
                (C.new_code1 |= (m.left >> 8) & 7),
                (C.new_code1 |= 128))
              : 0 != m.right &&
                ((C.new_code2 = 255 & m.right),
                (C.new_code1 |= (m.right >> 8) & 7));
        },
        g = () => {
          _(),
            n(
              [
                {
                  ...t,
                  new_type: c.MouseMove,
                  new_name: i("70110"),
                  new_code1: C.new_code1,
                  new_code2: C.new_code2,
                  new_code3: C.new_code3,
                },
              ],
              0
            );
        };
      return (0, p.jsx)(eD.h, {
        children: (0, p.jsxs)(ea.u_, {
          isOpen: u.isOpen,
          onClose: () => {
            n([], 0);
          },
          size: "lg",
          isCentered: !0,
          children: [
            (0, p.jsx)(el.Z, {}),
            (0, p.jsxs)(eu.h, {
              maxW: "50rem",
              opacity: 0.5,
              children: [
                (0, p.jsx)(ev.x, {
                  children: (0, p.jsxs)(eR.r, {
                    templateColumns: "1fr 10rem 1fr",
                    children: [
                      (0, p.jsx)(e0.P, {}),
                      (0, p.jsx)(e0.P, {
                        textAlign: "center",
                        children: i("70109"),
                      }),
                      (0, p.jsx)(e0.P, {}),
                    ],
                  }),
                }),
                (0, p.jsx)(en.o, {}),
                (0, p.jsx)(ed.f, {
                  children: (0, p.jsx)(et.xu, {
                    className: "flex justify-center",
                    w: "45rem",
                    children: (0, p.jsxs)("div", {
                      children: [
                        (0, p.jsxs)(aK.B, {
                          children: [
                            (0, p.jsx)(ah.Ui, {
                              children: " Up ",
                            }),
                            (0, p.jsx)(ew.I, {
                              className: "mr-5",
                              type: "number",
                              value: m.up,
                              onFocus: (e) => {
                                e.currentTarget.select();
                              },
                              onChange: (e) => {
                                y({
                                  ...m,
                                  up:
                                    Number(e.target.value) > 2e3
                                      ? 2e3
                                      : Number(e.target.value),
                                  down: 0,
                                });
                              },
                            }),
                            (0, p.jsx)(ah.Ui, {
                              children: "Down",
                            }),
                            (0, p.jsx)(ew.I, {
                              type: "number",
                              value: m.down,
                              onFocus: (e) => {
                                e.currentTarget.select();
                              },
                              onChange: (e) => {
                                y({
                                  ...m,
                                  down:
                                    Number(e.target.value) > 2e3
                                      ? 2e3
                                      : Number(e.target.value),
                                  up: 0,
                                });
                              },
                            }),
                          ],
                        }),
                        (0, p.jsxs)(aK.B, {
                          className: "mt-5",
                          children: [
                            (0, p.jsx)(ah.Ui, {
                              children: " Left ",
                            }),
                            (0, p.jsx)(ew.I, {
                              className: "mr-5",
                              type: "number",
                              value: m.left,
                              onFocus: (e) => {
                                e.currentTarget.select();
                              },
                              onChange: (e) => {
                                y({
                                  ...m,
                                  left:
                                    Number(e.target.value) > 2e3
                                      ? 2e3
                                      : Number(e.target.value),
                                  right: 0,
                                });
                              },
                            }),
                            (0, p.jsx)(ah.Ui, {
                              children: "Right",
                            }),
                            (0, p.jsx)(ew.I, {
                              type: "number",
                              value: m.right,
                              onFocus: (e) => {
                                e.currentTarget.select();
                              },
                              onChange: (e) => {
                                y({
                                  ...m,
                                  right:
                                    Number(e.target.value) > 2e3
                                      ? 2e3
                                      : Number(e.target.value),
                                  left: 0,
                                });
                              },
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                }),
                (0, p.jsx)(eo.m, {
                  children: (0, p.jsx)($.z, {
                    variant: "unstyled",
                    className: "new-btn",
                    mr: 3,
                    onClick: () => g(),
                    children: i("90010"),
                  }),
                }),
              ],
            }),
          ],
        }),
      });
    };
  function aN(e) {
    let { dlg: a, selectedKeyIndex: l, onChangeKey: u } = e,
      { t: v } = Z("common"),
      { keyInfos: n } = (0, r.useContext)(Q),
      [d, t] = (0, r.useState)(),
      [o, i] = (0, r.useState)(),
      [s, m] = (0, r.useState)({}),
      [y, C] = (0, r.useState)(n[l]),
      _ = (e) => {
        i({
          ctrl:
            "ctrl" == e
              ? !(null == o ? void 0 : o.ctrl)
              : !!(null == o ? void 0 : o.ctrl),
          alt:
            "alt" == e
              ? !(null == o ? void 0 : o.alt)
              : !!(null == o ? void 0 : o.alt),
          win:
            "win" == e
              ? !(null == o ? void 0 : o.win)
              : !!(null == o ? void 0 : o.win),
          shift:
            "shift" == e
              ? !(null == o ? void 0 : o.shift)
              : !!(null == o ? void 0 : o.shift),
        });
      };
    (0, r.useEffect)(() => {
      o && d && g();
    }, [o, d]);
    let g = () => {
        let e =
            ((null == o ? void 0 : o.alt) ? 4 : 0) +
            ((null == o ? void 0 : o.shift) ? 2 : 0) +
            ((null == o ? void 0 : o.win) ? 8 : 0) +
            ((null == o ? void 0 : o.ctrl) ? 1 : 0),
          a = [
            (null == o ? void 0 : o.alt) ? "ALT" : "",
            (null == o ? void 0 : o.ctrl) ? "CTRL" : "",
            (null == o ? void 0 : o.shift) ? "SHIFT" : "",
            (null == o ? void 0 : o.win) ? "WIN" : "",
            null == d ? void 0 : d.name,
          ].filter((e) => "" != e),
          l = eJ(s, {
            name: a.join("+"),
            code: a.join("+"),
            type: 32,
            value1: e,
            value2: (null == d ? void 0 : d.value2) || 0,
            value3: 0,
          });
        m(l),
          C({
            ...y,
            new_type: c.Standard,
            new_name: l.new_name,
            new_code1: l.new_code1,
            new_code2: l.new_code2,
            new_code3: l.new_code3,
          });
      },
      K = () => {
        u([y], 1), a.onClose();
      };
    return (0, p.jsx)(eD.h, {
      children: (0, p.jsxs)(ea.u_, {
        isOpen: a.isOpen,
        onClose: () => {
          u([], 1), a.onClose();
        },
        size: "lg",
        isCentered: !0,
        children: [
          (0, p.jsx)(el.Z, {}),
          (0, p.jsxs)(eu.h, {
            maxW: "50rem",
            opacity: 0.5,
            children: [
              (0, p.jsx)(ev.x, {
                children: (0, p.jsxs)(eR.r, {
                  templateColumns: "1fr 10rem 1fr",
                  children: [(0, p.jsx)(e0.P, {}), (0, p.jsx)(e0.P, {})],
                }),
              }),
              (0, p.jsx)(en.o, {}),
              (0, p.jsx)(ed.f, {
                children: (0, p.jsxs)(et.xu, {
                  className: "bg-lw-snuff-50 rounded-lg p-3",
                  children: [
                    (0, p.jsx)(et.xu, {
                      className:
                        " font-medium border-b border-lw-snuff-200 py-1.5 px-1",
                      children: v("90009"),
                    }),
                    (0, p.jsxs)(et.xu, {
                      className: "flex flex-col items-center py-6",
                      children: [
                        (0, p.jsxs)(et.xu, {
                          className: "commbo-keys",
                          children: [
                            (0, p.jsx)(et.xu, {
                              className: "commbo-key",
                              onClick: () => _("ctrl"),
                              "data-selected": !!(null == o ? void 0 : o.ctrl),
                              children: "Ctrl",
                            }),
                            (0, p.jsx)(et.xu, {
                              className: "commbo-key",
                              onClick: () => _("shift"),
                              "data-selected": !!(null == o ? void 0 : o.shift),
                              children: "Shift",
                            }),
                            (0, p.jsx)(et.xu, {
                              className: "commbo-key",
                              onClick: () => _("alt"),
                              "data-selected": !!(null == o ? void 0 : o.alt),
                              children: "Alt",
                            }),
                            (0, p.jsx)(et.xu, {
                              className: "commbo-key",
                              onClick: () => _("win"),
                              "data-selected": !!(null == o ? void 0 : o.win),
                              children: "Win",
                            }),
                          ],
                        }),
                        (0, p.jsx)(et.xu, {
                          className: "text-center",
                          children: (0, p.jsx)(er.d, {
                            className: "w-10",
                          }),
                        }),
                        (0, p.jsx)(et.xu, {
                          className: "text-center",
                          children: (0, p.jsx)(eQ, {
                            onChange: (e) => t(e),
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, p.jsx)(eo.m, {
                children: (0, p.jsx)($.z, {
                  variant: "unstyled",
                  className: "new-btn",
                  mr: 3,
                  onClick: () => K(),
                  children: v("90010"),
                }),
              }),
            ],
          }),
        ],
      }),
    });
  }
  var aw = function () {
      let {
          selectedKeyIndex: e,
          notifyOpenDlg: a,
          setNotifyOpenDlg: l,
          openComboDlg: u,
          setOpenComboDlg: v,
        } = (0, r.useContext)(ek),
        {
          connectedKeyboard: n,
          currentLayer: d,
          setKeyInfos: t,
          updateKeyInfo: o,
          keyboardLayout: i,
          keyInfos: s,
        } = (0, r.useContext)(Q),
        m = (0, q.q)(),
        y = (0, q.q)(),
        C = (e) => {
          e.dataTransfer.setData("keyCode", e.target.dataset.code);
        },
        { t: _ } = Z("common"),
        g = (e, a) => {
          e.type == c.MouseMove
            ? m.onOpen()
            : e.type == c.CustomCombination
            ? y.onOpen()
            : o(e, a);
        };
      (0, r.useEffect)(() => {
        a && m.onOpen();
      }, [a]),
        (0, r.useEffect)(() => {
          u && y.onOpen();
        }, [u]);
      let K = (a, u) => {
          u ? 1 == u && (v(!1), y.onClose()) : (l(!1), m.onClose()),
            0 != a.length &&
              (a.map((e) => {
                s[e.key_index] = e;
              }),
              t([...s]),
              null == n || n.setKeyInfo(a[0], e, d));
        },
        h = (0, r.useMemo)(() => {
          if ((null == i ? void 0 : i.customkey) == "v2") return at;
          if ((null == i ? void 0 : i.customkey) == "v3") return ao;
          if ((null == i ? void 0 : i.customkey) == "v6") return ac;
          if ((null == i ? void 0 : i.customkey) == "sv6") return ai;
          if ((null == i ? void 0 : i.customkey) == "v7") return am;
          if ((null == i ? void 0 : i.customkey) == "v9") return ap;
          if ((null == i ? void 0 : i.customkey) == "sm_kb") return ay;
          else if ((null == i ? void 0 : i.customkey) == "1_4k") return ad;
          else if ((null == i ? void 0 : i.customkey) == "v4") return ar;
          else if ((null == i ? void 0 : i.customkey) == "W817") return as;
          return E;
        }, [i]);
      return (0, p.jsxs)("div", {
        className: "key-setting bg-lw-snuff-50 min-h-[300px] rounded",
        children: [
          (0, p.jsxs)(eB.m, {
            variant: "unstyled",
            className: "pl-6 py-8 flex",
            children: [
              (0, p.jsx)(eE.t, {
                className: "gap-4 flex flex-col w-[150px]",
                children: h.map((e, a) =>
                  (0, p.jsx)(
                    eU.O,
                    {
                      className: "new-btn py-3 w-32",
                      children: _(e.id),
                    },
                    a
                  )
                ),
              }),
              (0, p.jsx)(eW.n, {
                className: "min-h-[300px] overflow-y-auto",
                children: h.map((a, l) =>
                  (0, p.jsx)(
                    eX.x,
                    {
                      p: "0",
                      children:
                        "full-kb" == a.layout
                          ? (0, p.jsx)(ag, {
                              keys: a.keycodes,
                            })
                          : (0, p.jsx)("div", {
                              className:
                                "flex gap-3 flex-wrap px-2 py-6 rounded h-full overflow-y-auto",
                              children: a.keycodes.map((a, l) =>
                                (0, p.jsx)(
                                  $.z,
                                  {
                                    className:
                                      "new-key-btn h-12 px-3 items-center break-words",
                                    draggable: "true",
                                    onDragStart: C,
                                    "data-code": JSON.stringify(a),
                                    onClick: () => g(a, e),
                                    children:
                                      "langid" in a ? _(a.langid) : a.name,
                                  },
                                  l
                                )
                              ),
                            }),
                    },
                    l
                  )
                ),
              }),
            ],
          }),
          m.isOpen
            ? (0, p.jsx)(ax, {
                dlg: m,
                selectedKeyIndex: e,
                onChangeKey: K,
              })
            : "",
          y.isOpen
            ? (0, p.jsx)(aN, {
                dlg: y,
                selectedKeyIndex: e,
                onChangeKey: K,
              })
            : "",
        ],
      });
    },
    aM = l(184),
    af = l(58055),
    aT = l(68686),
    aP = l(77797);
  function aF(e) {
    let { getInputProps: a, getRadioProps: l } = (0, aP.x)(e),
      u = a(),
      v = l();
    return (0, p.jsxs)(et.xu, {
      as: "label",
      children: [
        (0, p.jsx)("input", {
          ...u,
        }),
        (0, p.jsx)(et.xu, {
          ...v,
          cursor: "pointer",
          borderWidth: "1px",
          borderRadius: "md",
          boxShadow: "md",
          _checked: {
            bg: "teal.600",
            color: "white",
            borderColor: "teal.600",
          },
          _focus: {
            boxShadow: "outline",
          },
          px: 5,
          py: 3,
          children: e.children,
        }),
      ],
    });
  }
  var aL = function () {
      let {
          currentLayer: e,
          setCurrentLayer: a,
          connectedKeyboard: l,
          setKeyInfos: u,
          resetKeyboardData: v,
          keyboardConfig: n,
        } = (0, r.useContext)(Q),
        d = (0, J.p)(),
        { t } = Z("common"),
        [o, c] = (0, r.useState)("Duration1"),
        [y, C] = (0, r.useState)(!1),
        [_, g] = (0, r.useState)(120),
        K = async () => {
          a(0),
            null == l || l.restoreFactorySettings(),
            d({
              title: t("1102"),
              description: t("1101"),
              status: "success",
              duration: 3e3,
              isClosable: !0,
            }),
            setTimeout(() => {
              v();
            }, 2e3);
        };
      (0, r.useEffect)(() => {
        if (n && 0 !== n.autoSleepTime) {
          let e = s[n.autoSleepTime];
          void 0 === e && (g(n.autoSleepTime), (e = "DurationFE")), c(e);
        } else c("Duration1");
      }, [n]),
        (0, r.useEffect)(() => {
          "DurationFE" === o ? C(!0) : C(!1);
        }, [o]);
      let h = async (e) => {
          let a = 0;
          if ((c(e), "DurationFE" !== e)) {
            (a = s[e]), null == l || l.setAutoSleepTime(a);
            let u = m[a];
            void 0 === u &&
              ("DurationFF" === e && (u = t("1119")),
              "DurationFE" === e && (u = t("1120"))),
              d({
                title: t("1102"),
                description: t("1104") + u,
                status: "success",
                duration: 3e3,
                isClosable: !0,
              });
          }
        },
        x = async () => {
          let e = _;
          e < i.Min
            ? ((e = i.Min),
              d({
                title: t("1105"),
                description: t("1123"),
                status: "error",
                duration: 3e3,
                isClosable: !0,
              }),
              g(i.Min))
            : e > i.Max
            ? ((e = i.Max),
              d({
                title: t("1105"),
                description: t("1123"),
                status: "error",
                duration: 3e3,
                isClosable: !0,
              }),
              g(i.Min))
            : (null == l || l.setAutoSleepTime(e),
              d({
                title: t("1102"),
                description: t("1122"),
                status: "success",
                duration: 3e3,
                isClosable: !0,
              }));
        },
        N = (e) => {
          g(Number(e));
        },
        w = [
          {
            key: "Duration1",
            label: t("1110"),
          },
          {
            key: "Duration2",
            label: t("1111"),
          },
          {
            key: "Duration3",
            label: t("1112"),
          },
          {
            key: "Duration4",
            label: t("1113"),
          },
          {
            key: "DurationFF",
            label: t("1119"),
          },
          {
            key: "DurationFE",
            label: t("1120"),
          },
        ],
        { getRootProps: M, getRadioProps: f } = (0, aM.a)({
          name: "autoSleepTime",
          defaultValue: "Duration1",
          onChange: h,
          value: o,
        }),
        T = M();
      return (0, p.jsxs)("div", {
        className:
          "px-12 py-10 bg-lw-snuff-50 rounded text-black min-h-[350px] w-full h-full",
        children: [
          (null == n ? void 0 : n.autoSleepTime) === 0
            ? null
            : (0, p.jsxs)("div", {
                children: [
                  (0, p.jsxs)("div", {
                    className: "py-3",
                    children: [t("1103"), "："],
                  }),
                  (0, p.jsx)("div", {
                    className: "w-full h-full",
                    children: (0, p.jsxs)(af.U, {
                      ...T,
                      children: [
                        w.map((e) => {
                          let a = f({
                            value: e.key,
                          });
                          return (0, p.jsx)(
                            aF,
                            {
                              ...a,
                              children: e.label,
                            },
                            e.label
                          );
                        }),
                        y
                          ? (0, p.jsxs)(p.Fragment, {
                              children: [
                                (0, p.jsx)(ew.I, {
                                  placeholder: t("1121"),
                                  className: "w-[100px]",
                                  size: "md",
                                  type: "number",
                                  value: _,
                                  onChange: (e) => N(e.target.value),
                                }),
                                t("1121"),
                                (0, p.jsx)($.z, {
                                  className: "new-btn",
                                  onClick: () => x(),
                                  children: t("1003"),
                                }),
                              ],
                            })
                          : null,
                      ],
                    }),
                  }),
                  (0, p.jsx)("div", {}),
                ],
              }),
          (0, p.jsxs)("div", {
            children: [
              (0, p.jsxs)("div", {
                className: "py-3",
                children: [t("1100"), "："],
              }),
              (0, p.jsx)("div", {
                className: "w-full h-full",
                children: (0, p.jsx)($.z, {
                  className: "new-btn",
                  onClick: () => K(),
                  children: t("1101"),
                }),
              }),
            ],
          }),
          (0, p.jsxs)("div", {
            children: [
              (0, p.jsxs)("div", {
                className: "py-3",
                children: [t("1210"), "："],
              }),
              (0, p.jsx)("div", {
                className: "w-full h-full",
                children: (0, p.jsx)(aT.r, {
                  href: "https://www.baidu.com",
                  isExternal: !0,
                  color: "blue.500",
                  textDecoration: "underline",
                  _hover: {
                    color: "blue.600",
                  },
                  children: t("1211"),
                }),
              }),
            ],
          }),
        ],
      });
    },
    aj = l(34927),
    aR = l(14960);
  function aI() {
    let { t: e } = Z("common");
    return (0, p.jsx)("div", {
      children: (0, p.jsxs)(et.xu, {
        className: "mt-8 pb-10",
        children: [
          (0, p.jsx)(et.xu, {
            className: "text-2xl font-medium text-center",
            children: e("90015"),
          }),
          (0, p.jsxs)(ez.k, {
            className: "mt-4 gap-4",
            justifyContent: "center",
            children: [
              (0, p.jsxs)(ez.k, {
                className:
                  "bg-white w-fit shadow justify-center rounded px-12 py-6 items-center gap-8",
                children: [
                  (0, p.jsx)(et.xu, {
                    children: (0, p.jsx)("svg", {
                      className: "w-24",
                      viewBox: "0 0 1024 1024",
                      version: "1.1",
                      xmlns: "http://www.w3.org/2000/svg",
                      width: "48",
                      height: "48",
                      children: (0, p.jsx)("path", {
                        d: "M1024 486.4V0C836.8 25.6 651.2 51.2 464 81.6v409.6l560-4.8zM0 150.4v344c137.6 0 278.4-1.6 416-1.6v-400C278.4 112 137.6 129.6 0 150.4zM0 534.4v344c137.6 19.2 278.4 36.8 416 56V536c-137.6 0-278.4-1.6-416-1.6zM467.2 542.4c1.6 134.4 1.6 268.8 1.6 403.2C654.4 971.2 838.4 996.8 1024 1024V542.4H467.2z",
                        fill: "#333",
                      }),
                    }),
                  }),
                  (0, p.jsxs)(et.xu, {
                    children: [
                      (0, p.jsx)(et.xu, {
                        className: "py-4 font-medium text-xl text-black",
                        children: "Windows 8/10/11",
                      }),
                      (0, p.jsx)(aT.r, {
                        href: "https://github.com/daddasdsa/sd_tools/releases/download/v1.0.3-release/SDTech.Options.Setup.1.0.3.rar",
                        className: "new-btn rounded py-3 px-20 font-medium",
                        children: e("90013"),
                      }),
                    ],
                  }),
                ],
              }),
              (0, p.jsxs)(ez.k, {
                className:
                  "bg-white w-fit shadow justify-center rounded px-8 py-6 items-center gap-8",
                children: [
                  (0, p.jsx)(et.xu, {
                    children: (0, p.jsx)("svg", {
                      className: "w-24",
                      viewBox: "0 0 1024 1024",
                      version: "1.1",
                      xmlns: "http://www.w3.org/2000/svg",
                      "p-id": "3768",
                      width: "72",
                      height: "72",
                      children: (0, p.jsx)("path", {
                        d: "M849.124134 704.896288c-1.040702 3.157923-17.300015 59.872622-57.250912 118.190843-34.577516 50.305733-70.331835 101.018741-126.801964 101.909018-55.532781 0.976234-73.303516-33.134655-136.707568-33.134655-63.323211 0-83.23061 32.244378-135.712915 34.110889-54.254671 2.220574-96.003518-54.951543-130.712017-105.011682-70.934562-102.549607-125.552507-290.600541-52.30118-416.625816 36.040844-63.055105 100.821243-103.135962 171.364903-104.230899 53.160757-1.004887 103.739712 36.012192 136.028093 36.012192 33.171494 0 94.357018-44.791136 158.90615-38.089503 27.02654 1.151219 102.622262 11.298324 151.328567 81.891102-3.832282 2.607384-90.452081 53.724599-89.487104 157.76107C739.079832 663.275355 847.952448 704.467523 849.124134 704.896288M633.69669 230.749408c29.107945-35.506678 48.235584-84.314291 43.202964-132.785236-41.560558 1.630127-92.196819 27.600615-122.291231 62.896492-26.609031 30.794353-50.062186 80.362282-43.521213 128.270409C557.264926 291.935955 604.745311 264.949324 633.69669 230.749408",
                        fill: "#333333",
                        "p-id": "3769",
                      }),
                    }),
                  }),
                  (0, p.jsxs)(et.xu, {
                    children: [
                      (0, p.jsx)(et.xu, {
                        className: "py-4 font-medium text-xltext-black",
                        children: "Mac OS",
                      }),
                      (0, p.jsxs)(ez.k, {
                        gap: "1rem",
                        children: [
                          (0, p.jsxs)(et.xu, {
                            className: "space-y-2",
                            children: [
                              (0, p.jsx)(et.xu, {
                                children: e("90031"),
                              }),
                              (0, p.jsx)(et.xu, {
                                children: (0, p.jsx)(aT.r, {
                                  href: "https://github.com/daddasdsa/sd_tools/releases/download/v1.0.3-release/SDTech.Options-mac-Intel-1.0.3.zip",
                                  className:
                                    "new-btn rounded py-3 px-20 font-medium",
                                  children: e("90013"),
                                }),
                              }),
                            ],
                          }),
                          (0, p.jsxs)(et.xu, {
                            className: "space-y-2",
                            children: [
                              (0, p.jsx)(et.xu, {
                                children: e("90032"),
                              }),
                              (0, p.jsx)(et.xu, {
                                children: (0, p.jsx)(aT.r, {
                                  href: "https://github.com/daddasdsa/sd_tools/releases/download/v1.0.3-release/SDTech.Option-mac-M-1.0.3.zip",
                                  className:
                                    "new-btn rounded py-3 px-20 font-medium",
                                  children: e("90013"),
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    });
  }
  var aS = function () {
      let { currentTab: e } = (0, r.useContext)(eK),
        {
          currentLayer: a,
          setCurrentLayer: l,
          currentProfile: u,
          setCurrentProfile: v,
          keyboardConfig: n,
          setKeyInfos: d,
          keyInfos: t,
          reloadKeyInfo: o,
          connectedKeyboard: c,
        } = (0, r.useContext)(Q),
        [i, s] = (0, r.useState)(0),
        m = async (e) => {
          l(e), await o(e);
        },
        y = async (e) => {
          await (null == c ? void 0 : c.setCurrentProfile(e)), v(e), await o(0);
        },
        { t: C } = Z("common"),
        [_, g] = (0, aj.H)();
      (0, r.useEffect)(() => {
        (async () => {
          await g(
            _.current,
            {
              opacity: 0.6,
            },
            {
              duration: 0.2,
            }
          ),
            await g(
              _.current,
              {
                opacity: 1,
              },
              {
                duration: 0.5,
              }
            );
        })();
      }, [e]),
        (0, r.useEffect)(() => {}, [a, u]);
      let K = (e) => {
        s(e),
          e
            ? m(1)
            : ((null == n ? void 0 : n.layerCnt) &&
                (null == n ? void 0 : n.layerCnt) < 3 &&
                (null == n ? void 0 : n.profileCnt) < 2 &&
                m(0),
              (null == n ? void 0 : n.profileCnt) &&
                (null == n ? void 0 : n.profileCnt) > 0 &&
                (m(0), y(u)));
      };
      return (0, p.jsxs)(eR.r, {
        templateRows: "5fr minmax(300px, 4fr)",
        className: "h-[calc(100vh-4rem)] p-4 gap-2 min-h-[900px] w-full",
        ref: _,
        children: [
          (0, p.jsx)(et.xu, {
            hidden: "macro" != e,
            as: aR.E.div,
            animate: {
              opacity: 1,
            },
            style: {
              opacity: 0,
            },
            children: (0, p.jsx)(ej, {}),
          }),
          (0, p.jsxs)(et.xu, {
            as: aR.E.div,
            className: "flex min-w-[500px] gap-2",
            hidden: "macro" == e || "download" == e,
            animate: {
              opacity: 1,
            },
            style: {
              opacity: 0,
            },
            children: [
              (0, p.jsx)(e4, {}),
              (0, p.jsxs)("div", {
                className:
                  "bg-lw-snuff-50 min-w-[180px] text-white rounded pt-6 relative",
                children: [
                  i
                    ? (0, p.jsxs)(p.Fragment, {
                        children: [
                          (null == n ? void 0 : n.layerCnt) &&
                          (null == n ? void 0 : n.layerCnt) > 1
                            ? (0, p.jsx)("div", {
                                className: "py-2 card-title",
                                "aria-selected": 1 == a,
                                onClick: () => m(1),
                                children: C("701"),
                              })
                            : (0, p.jsx)(p.Fragment, {}),
                          (null == n ? void 0 : n.layerCnt) &&
                          (null == n ? void 0 : n.layerCnt) > 2
                            ? (0, p.jsxs)("div", {
                                className: "py-2 card-title mt-2",
                                "aria-selected": 2 == a,
                                onClick: () => m(2),
                                children: [C("701"), "3"],
                              })
                            : (0, p.jsx)(p.Fragment, {}),
                          (null == n ? void 0 : n.layerCnt) &&
                          (null == n ? void 0 : n.layerCnt) > 3
                            ? (0, p.jsxs)("div", {
                                className: "py-2 card-title mt-2",
                                "aria-selected": 3 == a,
                                onClick: () => m(3),
                                children: [C("701"), "4"],
                              })
                            : (0, p.jsx)(p.Fragment, {}),
                          (null == n ? void 0 : n.layerCnt) &&
                          (null == n ? void 0 : n.layerCnt) > 4
                            ? (0, p.jsxs)("div", {
                                className: "py-2 card-title mt-2",
                                "aria-selected": 4 == a,
                                onClick: () => m(4),
                                children: [C("701"), "5"],
                              })
                            : (0, p.jsx)(p.Fragment, {}),
                          (null == n ? void 0 : n.layerCnt) &&
                          (null == n ? void 0 : n.layerCnt) > 5
                            ? (0, p.jsxs)("div", {
                                className: "py-2 card-title mt-2",
                                "aria-selected": 5 == a,
                                onClick: () => m(5),
                                children: [C("701"), "6"],
                              })
                            : (0, p.jsx)(p.Fragment, {}),
                        ],
                      })
                    : (0, p.jsxs)(p.Fragment, {
                        children: [
                          (0, p.jsxs)("div", {
                            className: "py-2 card-title",
                            "aria-selected": 0 == u,
                            onClick: () => y(0),
                            children: [C("705"), "1"],
                          }),
                          (null == n ? void 0 : n.profileCnt) &&
                          (null == n ? void 0 : n.profileCnt) > 1
                            ? (0, p.jsxs)("div", {
                                className: "py-2 card-title mt-2",
                                "aria-selected": 1 == u,
                                onClick: () => y(1),
                                children: [C("705"), "2"],
                              })
                            : (0, p.jsx)(p.Fragment, {}),
                          (null == n ? void 0 : n.profileCnt) &&
                          (null == n ? void 0 : n.profileCnt) > 2
                            ? (0, p.jsxs)("div", {
                                className: "py-2 card-title mt-2",
                                "aria-selected": 2 == u,
                                onClick: () => y(2),
                                children: [C("705"), "3"],
                              })
                            : (0, p.jsx)(p.Fragment, {}),
                          (null == n ? void 0 : n.profileCnt) &&
                          (null == n ? void 0 : n.profileCnt) > 3
                            ? (0, p.jsxs)("div", {
                                className: "py-2 card-title mt-2",
                                "aria-selected": 3 == u,
                                onClick: () => y(3),
                                children: [C("705"), "4"],
                              })
                            : (0, p.jsx)(p.Fragment, {}),
                          (null == n ? void 0 : n.profileCnt) &&
                          (null == n ? void 0 : n.profileCnt) > 4
                            ? (0, p.jsxs)("div", {
                                className: "py-2 card-title mt-2",
                                "aria-selected": 4 == u,
                                onClick: () => y(4),
                                children: [C("705"), "5"],
                              })
                            : (0, p.jsx)(p.Fragment, {}),
                          (null == n ? void 0 : n.profileCnt) &&
                          (null == n ? void 0 : n.profileCnt) > 5
                            ? (0, p.jsxs)("div", {
                                className: "py-2 card-title mt-2",
                                "aria-selected": 5 == u,
                                onClick: () => y(5),
                                children: [C("705"), "6"],
                              })
                            : (0, p.jsx)(p.Fragment, {}),
                        ],
                      }),
                  (0, p.jsxs)("div", {
                    className: "absolute bottom-0 flex w-full",
                    children: [
                      (0, p.jsx)($.z, {
                        className: "flex-1",
                        style: i
                          ? {}
                          : {
                              background: "#0071CF",
                            },
                        onClick: () => K(0),
                        children: C("700"),
                      }),
                      (null == n ? void 0 : n.layerCnt) &&
                      (null == n ? void 0 : n.layerCnt) > 1
                        ? (0, p.jsx)($.z, {
                            className: "flex-1",
                            style: i
                              ? {
                                  background: "#0071CF",
                                }
                              : {},
                            onClick: () => K(1),
                            children: C("701"),
                          })
                        : (0, p.jsx)(p.Fragment, {}),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, p.jsxs)(et.xu, {
            as: aR.E.div,
            style: {
              opacity: 0,
            },
            animate: {
              opacity: 1,
            },
            children: [
              (0, p.jsx)(et.xu, {
                hidden: "light" != e,
                children: (0, p.jsx)(an, {}),
              }),
              (0, p.jsx)(et.xu, {
                hidden: "key" != e,
                children: (0, p.jsx)(aw, {}),
              }),
              (0, p.jsx)(et.xu, {
                hidden: "config" != e,
                children: (0, p.jsx)(aL, {}),
              }),
              (0, p.jsx)(et.xu, {
                hidden: "download" != e,
                children: (0, p.jsx)(aI, {}),
              }),
            ],
          }),
        ],
      });
    },
    ab = l(95291),
    aO = l(90102),
    ak = l(20903),
    aA = l(23643),
    aD = l(80038),
    aB = l(89932),
    aE = l(34488),
    aU = l(47475);
  let aW = [
    {
      title: "70",
    },
    {
      title: "71",
    },
    {
      title: "72",
    },
  ];
  var aX = function (e) {
      let { step: a = 0 } = e,
        { activeStep: l, setActiveStep: u } = (0, ab.h)({
          index: 0,
          count: aW.length,
        });
      (0, r.useEffect)(() => {
        u(a);
      }, [a]);
      let { t: v } = Z("common");
      return (0, p.jsx)(et.xu, {
        position: "relative",
        w: "25rem",
        margin: "0 auto",
        children: (0, p.jsx)(aO.v, {
          size: "sm",
          index: l,
          gap: "0",
          colorScheme: "red",
          className: "link-status",
          children: aW.map((e, a) =>
            (0, p.jsxs)(
              ak.h,
              {
                className: "!gap-0",
                children: [
                  (0, p.jsxs)(aA.O, {
                    className: "relative bg-transparent",
                    children: [
                      (0, p.jsx)(aD.k, {
                        complete: (0, p.jsx)(aB.Z, {}),
                      }),
                      (0, p.jsx)(et.xu, {
                        className: "absolute top-8 w-60 ",
                        children: (0, p.jsx)(aE.r, {
                          className: "!font-medium !text-base !text-stone-900",
                          children: v(e.title),
                        }),
                      }),
                    ],
                  }),
                  (0, p.jsx)(aU.F, {
                    className: "!ms-0",
                  }),
                ],
              },
              a
            )
          ),
        }),
      });
    },
    aV = function () {
      let { t: e } = Z("common");
      return (0, p.jsxs)(ez.k, {
        direction: "column",
        className:
          "justify-center gap-2 items-center bg-lw-gray-200 rounded-md pt-10 pb-6 px-16 shadow",
        children: [
          (0, p.jsx)(ex.E, {
            src: "kb_bg.png",
            h: "6rem",
          }),
          (0, p.jsx)("div", {
            className: "text-lg",
            children: e("5014"),
          }),
        ],
      });
    },
    aG = l(22811),
    aH = function (e) {
      let { onWell: a } = e,
        { t: l, i18n: u, changeLanguage: v } = Z("common"),
        { isBrowser: n } = (0, r.useContext)(eK),
        d = (e) => {
          v(e);
        };
      return (0, p.jsxs)("div", {
        className: "bg-lw-snuff-100 flex flex-col min-h-screen",
        children: [
          (0, p.jsxs)("div", {
            className: "flex-grow",
            children: [
              (0, p.jsxs)("div", {
                className:
                  "flex justify-end w-32 absolute top-[50px] right-[120px] justify-between",
                children: [
                  (0, p.jsx)(e_.default, {
                    className:
                      "w-14 px-2 py-2 hover:cursor-pointer hover:bg-gray-300 rounded",
                    href: "cn" == u.resolvedLanguage ? "./doc" : "./doc-en",
                    children: (0, p.jsx)(ee.u, {
                      label: l("1203"),
                      padding: "0.5rem",
                      children: (0, p.jsxs)("svg", {
                        className: "w-10 fill-gray-600",
                        viewBox: "0 0 1024 1024",
                        version: "1.1",
                        xmlns: "http://www.w3.org/2000/svg",
                        "p-id": "7741",
                        width: "32",
                        height: "32",
                        children: [
                          (0, p.jsx)("path", {
                            d: "M512 85.333333C276.693333 85.333333 85.333333 276.693333 85.333333 512s191.36 426.666667 426.666667 426.666667 426.666667-191.36 426.666667-426.666667S747.306667 85.333333 512 85.333333z m0 768c-188.16 0-341.333333-153.173333-341.333333-341.333333S323.84 170.666667 512 170.666667s341.333333 153.173333 341.333333 341.333333-153.173333 341.333333-341.333333 341.333333z",
                          }),
                          (0, p.jsx)("path", {
                            d: "M511.146667 253.866667c-88.32 0.426667-160 72.746667-160 160.853333 0 23.466667 19.2 42.666667 42.666666 42.666667s42.666667-19.2 42.666667-42.666667c0-41.386667 33.706667-75.306667 74.453333-75.52 41.813333 0.426667 76.16 34.986667 76.8 75.946667-0.213333 29.013333-16.426667 54.826667-41.173333 66.986666-45.653333 20.48-75.946667 65.92-77.226667 117.12v4.906667c0 23.466667 19.2 42.666667 42.666667 42.666667s42.666667-19.2 42.666667-42.666667v-3.84c0.426667-17.28 10.88-33.066667 27.946666-40.746667 55.466667-27.093333 90.026667-82.133333 90.453334-144.64-1.066667-87.893333-73.386667-160.213333-161.92-161.066666zM512 661.12c-23.466667 0-42.666667 19.2-42.666667 42.666667v23.68c0 23.466667 19.2 42.666667 42.666667 42.666666s42.666667-19.2 42.666667-42.666666v-23.68c0-23.466667-19.2-42.666667-42.666667-42.666667z",
                          }),
                        ],
                      }),
                    }),
                  }),
                  (0, p.jsx)("div", {
                    className:
                      "w-14 hover:cursor-pointer hover:bg-gray-300 rounded flex",
                    children: (0, p.jsxs)(ei.v, {
                      children: [
                        (0, p.jsx)(es.j, {
                          children: (0, p.jsx)("svg", {
                            className: "w-14 px-2 fill-gray-600",
                            viewBox: "0 0 1024 1024",
                            version: "1.1",
                            xmlns: "http://www.w3.org/2000/svg",
                            width: "32",
                            height: "32",
                            children: (0, p.jsx)("path", {
                              d: "M213.333333 640v85.333333a85.333333 85.333333 0 0 0 78.933334 85.12L298.666667 810.666667h128v85.333333H298.666667a170.666667 170.666667 0 0 1-170.666667-170.666667v-85.333333h85.333333z m554.666667-213.333333l187.733333 469.333333h-91.946666l-51.242667-128h-174.506667l-51.157333 128h-91.904L682.666667 426.666667h85.333333z m-42.666667 123.093333L672.128 682.666667h106.325333L725.333333 549.76zM341.333333 85.333333v85.333334h170.666667v298.666666H341.333333v128H256v-128H85.333333V170.666667h170.666667V85.333333h85.333333z m384 42.666667a170.666667 170.666667 0 0 1 170.666667 170.666667v85.333333h-85.333333V298.666667a85.333333 85.333333 0 0 0-85.333334-85.333334h-128V128h128zM256 256H170.666667v128h85.333333V256z m170.666667 0H341.333333v128h85.333334V256z",
                            }),
                          }),
                        }),
                        (0, p.jsxs)(em.q, {
                          w: "5rem",
                          minW: "8rem",
                          children: [
                            (0, p.jsx)(ep.s, {
                              onClick: () => d("cn"),
                              children: "简体中文",
                            }),
                            (0, p.jsx)(ep.s, {
                              onClick: () => d("en"),
                              children: "English",
                            }),
                            (0, p.jsx)(ep.s, {
                              onClick: () => d("ru"),
                              children: "Русский язык",
                            }),
                            (0, p.jsx)(ep.s, {
                              onClick: () => d("fr"),
                              children: "Fran\xe7ais",
                            }),
                            (0, p.jsx)(ep.s, {
                              onClick: () => d("es"),
                              children: "Spanish",
                            }),
                            (0, p.jsx)(ep.s, {
                              onClick: () => d("pt"),
                              children: "Portugu\xeas",
                            }),
                            (0, p.jsx)(ep.s, {
                              onClick: () => d("ja"),
                              children: "日本語",
                            }),
                            (0, p.jsx)(ep.s, {
                              onClick: () => d("cz"),
                              children: "Čeština",
                            }),
                            (0, p.jsx)(ep.s, {
                              onClick: () => d("ko"),
                              children: "한국인",
                            }),
                            (0, p.jsx)(ep.s, {
                              onClick: () => d("ar"),
                              children: "اللغة العربية",
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              (0, p.jsxs)(ez.k, {
                direction: "column",
                justifyContent: "center",
                textAlign: "center",
                w: "60rem",
                margin: "0 auto",
                children: [
                  (0, p.jsx)("span", {
                    className:
                      "text-5xl font-bold mt-12 beta relative w-fit mx-auto text-black",
                    children: l("5000"),
                  }),
                  (0, p.jsx)("div", {
                    className: "w-[40rem] mx-auto mt-12 font-medium text-black",
                    children: l("5001"),
                  }),
                  (0, p.jsx)("div", {
                    className: "w-[40rem] mx-auto mt-6 text-black",
                    children: l("5002"),
                  }),
                  (0, p.jsx)("div", {
                    className: "mt-8",
                    children: (0, p.jsx)("button", {
                      className:
                        "new-btn rounded-sm py-3 px-20 text-lg font-medium",
                      onClick: () => a(),
                      children: l("5003"),
                    }),
                  }),
                  (0, p.jsx)("div", {
                    className: "mx-auto mt-8",
                    children: (0, p.jsx)(ex.E, {
                      src: "home_device.png",
                      w: "800px",
                    }),
                  }),
                  (0, p.jsxs)(et.xu, {
                    className: "font-bold mt-12 pb-10",
                    children: [
                      (0, p.jsx)("div", {
                        className: "text-3xl mb-8",
                        children: l("10000"),
                      }),
                      (0, p.jsx)(e_.default, {
                        className: "hover:text-sky-600 text-2xl pr-16",
                        href: "https://www.bilibili.com/video/BV1QH78zhEWS/?spm_id_from=333.1387.list.card_archive.click&vd_source=acbf06c971fd495c9d11ed182fc82f24",
                        target: "_blank",
                        children: l("10001"),
                      }),
                      (0, p.jsx)(e_.default, {
                        className: "hover:text-sky-600 text-2xl",
                        href: "https://www.bilibili.com/video/BV1QH78zhEcq/?spm_id_from=333.1387.list.card_archive.click&vd_source=acbf06c971fd495c9d11ed182fc82f24",
                        target: "_blank",
                        children: l("10002"),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, p.jsxs)(et.xu, {
            className: "text-center",
            hidden: !n,
            children: [
              "Copyright \xa9",
              new Date().getFullYear(),
              " SDCX-TECH",
              (0, p.jsx)(aG.i, {
                orientation: "vertical",
              }),
              (0, p.jsx)(e_.default, {
                className: "hover:text-sky-600",
                href: "https://beian.miit.gov.cn/",
                target: "_blank",
                children: "粤ICP备2025389199号",
              }),
            ],
          }),
        ],
      });
    },
    az = function () {
      let { connectedKeyboard: e, connectKeyboard: a } = (0, r.useContext)(Q),
        { t: l } = Z("common"),
        [u, v] = (0, r.useState)(0),
        [n, d] = (0, r.useState)(!0),
        t = async () => {
          v(2), await a(), v(3);
        },
        o = () => {};
      return n
        ? (0, p.jsx)(aH, {
            onWell: () => t(),
          })
        : (0, p.jsx)("section", {
            className:
              "text-center font-medium bg-lw-snuff-100 h-screen flex flex-col justify-between",
            children: (0, p.jsxs)("div", {
              children: [
                (0, p.jsx)(et.xu, {
                  className: "pt-12",
                  children: (0, p.jsx)(aX, {
                    step: u,
                  }),
                }),
                (0, p.jsx)("h2", {
                  className: "text-4xl pt-16 pb-4",
                  children: l("5004"),
                }),
                (0, p.jsx)("p", {
                  className: "py-4 text-lg ",
                  children: l("5005"),
                }),
                (0, p.jsx)("div", {
                  className: "flex justify-center gap-3 pt-4 pb-10",
                  children: e
                    ? (0, p.jsxs)("div", {
                        children: [
                          (0, p.jsx)(aV, {}),
                          (0, p.jsx)("div", {
                            className: "mt-4",
                            children: (0, p.jsx)($.z, {
                              size: "sm",
                              className:
                                "!bg-gray-600 text-white hover:!bg-gray-500",
                              onClick: () => o(),
                              children: l("5006"),
                            }),
                          }),
                        ],
                      })
                    : (0, p.jsx)(p.Fragment, {
                        children: (0, p.jsx)("button", {
                          className: "new-btn rounded-sm py-6 px-20 text-lg",
                          onClick: () => t(),
                          children: l("5007"),
                        }),
                      }),
                }),
                (0, p.jsxs)("div", {
                  className:
                    "w-[600px]  mx-auto bg-lw-gray-200 py-10 px-[80px] rounded-lg text-left",
                  children: [
                    (0, p.jsx)("div", {
                      className: "text-3xl pb-4 hidden",
                      children: l("5008"),
                    }),
                    (0, p.jsxs)("div", {
                      className:
                        "border border-zinc-300 bg-zinc-100 rounded-2xl px-10 py-4",
                      children: [
                        (0, p.jsx)("div", {
                          className: "py-2 text-lg",
                          children: l("5009"),
                        }),
                        (0, p.jsx)("ul", {
                          className:
                            "h-[100px] border border-zinc-300 bg-zinc-100 rounded-lg overflow-hidden",
                          children: (0, p.jsx)("li", {
                            className: "px-4 py-2 text-lg bg-zinc-200",
                            children: "SIDE-KEYBOARD",
                          }),
                        }),
                        (0, p.jsxs)("div", {
                          className: "flex justify-end gap-2 pt-8",
                          children: [
                            (0, p.jsx)("div", {
                              className: "px-3 py-1.5 rounded bg-zinc-200 ",
                              children: l("5010"),
                            }),
                            (0, p.jsx)("div", {
                              className: "px-3 py-1.5 rounded bg-blue-200",
                              children: l("5011"),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, p.jsxs)("div", {
                  className:
                    "px-8 py-4 my-4 rounded-md bg-lw-gray-200 w-[600px] mx-auto flex items-center gap-2",
                  children: [
                    (0, p.jsx)("svg", {
                      className: "w-5",
                      viewBox: "0 0 1024 1024",
                      version: "1.1",
                      xmlns: "http://www.w3.org/2000/svg",
                      "p-id": "25981",
                      width: "32",
                      height: "32",
                      children: (0, p.jsx)("path", {
                        d: "M512 938.666667C276.352 938.666667 85.333333 747.648 85.333333 512S276.352 85.333333 512 85.333333s426.666667 191.018667 426.666667 426.666667-191.018667 426.666667-426.666667 426.666667z m-42.666667-298.666667v85.333333h85.333334v-85.333333h-85.333334z m0-341.333333v256h85.333334V298.666667h-85.333334z",
                        "p-id": "25982",
                        fill: "#999999",
                      }),
                    }),
                    (0, p.jsx)("span", {
                      className: "text-gray-600",
                      children: l("5012"),
                    }),
                  ],
                }),
              ],
            }),
          });
    };
  let aZ = {},
    aQ = {},
    aY = (e) =>
      e.filter((e) => {
        var a;
        return null === (a = e.collections) || void 0 === a
          ? void 0
          : a.some((e) => 2 === e.usage && 65280 === e.usagePage);
      }),
    aJ = () =>
      (self.crypto && self.crypto.randomUUID && self.crypto.randomUUID()) ||
      "kb-path:".concat(Math.random()),
    aq = (e) => {
      var a, l;
      let u = e.__path || aJ();
      e.__path = u;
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
      return (a$._cache[u] = v);
    },
    a$ = {
      _cache: {},
      requestDevice: async () => {
        let e = await navigator.hid.requestDevice({
          filters: window.__hidDeviceFilters2,
        });
        return e.forEach(aq), e[0];
      },
      getFilteredDevices: async () => {
        try {
          return aY(await navigator.hid.getDevices());
        } catch (e) {
          return [];
        }
      },
      devices: async function () {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          a = await a$.getFilteredDevices();
        if (0 === a.length || e) {
          try {
            await a$.requestDevice();
          } catch (e) {
            return [];
          }
          a = await a$.getFilteredDevices();
        }
        return a.map(aq);
      },
      HID: class {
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
        setupListeners() {
          this._hidDevice &&
            this._hidDevice._device.addEventListener("inputreport", (e) => {
              0 !== aQ[this.address].length
                ? aQ[this.address].shift()(new Uint8Array(e.data.buffer))
                : aZ[this.address].push({
                    currTime: Date.now(),
                    message: new Uint8Array(e.data.buffer),
                  });
            });
        }
        read(e) {
          if (
            (this.fastForwardGlobalBuffer(Date.now()),
            aZ[this.address].length > 0)
          ) {
            var a;
            e(
              void 0,
              null === (a = aZ[this.address].shift()) || void 0 === a
                ? void 0
                : a.message
            );
          } else aQ[this.address].push((a) => e(void 0, a));
        }
        fastForwardGlobalBuffer(e) {
          let a = aZ[this.address].length;
          for (; a; )
            if ((a--, aZ[this.address][0].currTime < e))
              aZ[this.address].shift();
            else break;
        }
        async write(e) {
          var a;
          await this.openPromise;
          let l = new Uint8Array(e.slice(1));
          await (null === (a = this._hidDevice) || void 0 === a
            ? void 0
            : a._device.sendReport(0, l));
        }
        constructor(e) {
          (this.interface = -1),
            (this.vendorId = -1),
            (this.productId = -1),
            (this.productName = ""),
            (this.address = ""),
            (this.openPromise = Promise.resolve()),
            (this.readP = a0((e) => this.read(e))),
            (this._hidDevice = a$._cache[e]),
            this._hidDevice &&
              ((this.vendorId = this._hidDevice.vendorId),
              (this.productId = this._hidDevice.productId),
              (this.address = this._hidDevice.address),
              (this.interface = this._hidDevice.interface),
              (this.productName = this._hidDevice.productName),
              (aZ[this.address] = aZ[this.address] || []),
              (aQ[this.address] = aQ[this.address] || []),
              this._hidDevice._device.opened || this.open());
        }
      },
    },
    a0 = (e) => () =>
      new Promise((a, l) => {
        e((e, u) => {
          e ? l(e) : a(u);
        });
      });
  // HID Device Monitor - extracted to hid-device-monitor.js
  let a2 = window.__hidDeviceMonitor.HIDDeviceMonitor;
  var a3 = function () {
    let {
      connectedKeyboard: e,
      disconnectKeyboard: a,
      upgrade: l,
      keyboardConfig: u,
      keyboardLayout: v,
    } = (0, r.useContext)(Q);
    (0, r.useEffect)(() => {
      a2.startMonitoring(),
        a2.on("remove", () => {
          a();
        }),
        a2.on("change", () => {});
    }, []);
    let n = (0, r.useCallback)((e) => {
        let a = window.devicePixelRatio || 0.6;
        e.ctrlKey && e.deltaY < 0 && a >= 0.6 && e.preventDefault();
      }, []),
      d = (0, r.useCallback)((e) => {
        let a = window.devicePixelRatio || 0.6;
        (e.ctrlKey || e.metaKey) &&
          ("+" === e.key ||
            "=" === e.key ||
            ("ArrowUp" === e.key && e.ctrlKey)) &&
          a >= 0.6 &&
          e.preventDefault();
      }, []);
    return (
      (0, r.useEffect)(
        () => (
          document.addEventListener("wheel", n, {
            passive: !1,
          }),
          document.addEventListener("keydown", d),
          () => {
            document.removeEventListener("wheel", n),
              document.removeEventListener("keydown", d);
          }
        ),
        [n, d]
      ),
      (0, r.useEffect)(() => {
        let e;
        let a =
            ((e = document.querySelector('meta[name="viewport"]')) ||
              (((e = document.createElement("meta")).name = "viewport"),
              document.head.appendChild(e)),
            e),
          l = a.content;
        return (
          a.setAttribute(
            "content",
            "width=device-width, initial-scale=1.0, maximum-scale=".concat(
              0.6,
              ", user-scalable=yes"
            )
          ),
          () => {
            a.setAttribute("content", l);
          }
        );
      }, []),
      (0, p.jsx)(p.Fragment, {
        children:
          e || l
            ? (0, p.jsxs)("main", {
                className:
                  "bg-lw-snuff-100 flex flex-col min-h-[900px] h-screen overflow-auto",
                children: [
                  (0, p.jsx)(eg, {}),
                  (0, p.jsxs)("section", {
                    className: "flex flex-1",
                    children: [(0, p.jsx)(eN, {}), (0, p.jsx)(aS, {})],
                  }),
                ],
              })
            : (0, p.jsx)(az, {}),
      })
    );
  };
  function a1() {
    return (0, p.jsx)(Y, {
      children: (0, p.jsx)(eh, {
        children: (0, p.jsx)(eA, {
          children: (0, p.jsx)(a3, {}),
        }),
      }),
    });
  }
};
