/**
 * Device Protocol Wrapper - Command queue management
 * Extracted from decompilationMain.js (class F)
 * 
 * This class wraps HID communication with a command queue to prevent
 * concurrent access issues and provide timeout/delay capabilities.
 */

(function() {
  'use strict';

  // Get dependencies from other modules
  const { cache: w, reportCache: M, HIDDevice: N, createHIDDevice: P } = window.__hidCommunication;

  /**
   * Device Protocol Wrapper Class (F)
   * Manages command queue and provides high-level protocol methods
   */
  class DeviceProtocolWrapper {
    constructor(e) {
      this.test = false;
      this.address = e;
      
      if ("demo" == e) {
        this.test = true;
        w[e] = {
          hid: new N(e),
        };
      } else if (!w[e]) {
        let a = P(e);
        w[e] = {
          hid: a,
        };
      }
    }

    refresh(e) {
      this.address = e;
      w[e] = {
        hid: P(e),
      };
    }

    get commandQueueWrapper() {
      return (
        M[this.address] ||
          (M[this.address] = {
            isFlushing: false,
            commandQueue: [],
          }),
        M[this.address]
      );
    }

    async timeout(e) {
      return new Promise((a, l) => {
        this.commandQueueWrapper.commandQueue.push({
          res: a,
          rej: l,
          args: () =>
            new Promise((l) =>
              setTimeout(() => {
                l(), a(void 0);
              }, e)
            ),
        });
        this.commandQueueWrapper.isFlushing || this.flushQueue();
      });
    }

    async getKeyLayoutBytes(e) {
      return await this.getDeviceData(6, e);
    }

    async setKeyMacroBytes(e) {
      await this.sendDeviceData(6, e);
    }

    async getKeyRGBBytes(e) {
      return await this.getDeviceData(6, e);
    }

    async setKeyRGBBytes(e) {
      await this.sendDeviceData(6, e);
    }

    async getMacroBytes(e) {
      return await this.getDeviceData(6, e);
    }

    async restoreFactorySettings() {
      await this.sendDeviceData(6, [15, 255]);
    }

    async goToIAP() {
      let e = await this.getDeviceData(90, [160]),
        a = {
          isSuccess: false,
          data: e,
        };
      return 255 == e[2] && (a.isSuccess = true), a;
    }

    async sendDeviceData(e) {
      let a =
        arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      return new Promise((l, u) => {
        this.commandQueueWrapper.commandQueue.push({
          res: l,
          rej: u,
          args: ["get", e, a],
        });
        this.commandQueueWrapper.isFlushing || this.flushQueue();
      });
    }

    async sendData(e) {
      let a =
        arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      return new Promise((l, u) => {
        this.commandQueueWrapper.commandQueue.push({
          res: l,
          rej: u,
          args: ["send", e, a],
        });
        this.commandQueueWrapper.isFlushing || this.flushQueue();
      });
    }

    async getDeviceData(e) {
      let a =
        arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      return new Promise((l, u) => {
        this.commandQueueWrapper.commandQueue.push({
          res: l,
          rej: u,
          args: ["get", e, a],
        });
        this.commandQueueWrapper.isFlushing || this.flushQueue();
      });
    }

    async flushQueue() {
      if (true !== this.commandQueueWrapper.isFlushing) {
        for (
          this.commandQueueWrapper.isFlushing = true;
          0 !== this.commandQueueWrapper.commandQueue.length;
        ) {
          let {
            res: e,
            rej: a,
            args: l,
          } = this.commandQueueWrapper.commandQueue.shift();
          if ("function" == typeof l) await l(), e();
          else
            try {
              if ("send" == l[0]) {
                let a = await this.webhid_send_command(...l);
                e(a);
              } else {
                let a = await this.webhid_write_command(...l);
                e(a);
              }
            } catch (e) {
              a(e);
            }
        }
        this.commandQueueWrapper.isFlushing = false;
      }
    }

    getHID() {
      return this.address ? w[this.address].hid : null;
    }

    async webhid_read_command() {
      return this.getHID().readP();
    }

    async webhid_send_command(e, a) {
      let l =
          arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
        u = [0, a, ...l],
        v = Array(65).fill(0);
      return (
        u.forEach((e, a) => {
          v[a] = e;
        }),
        await this.getHID().write(v),
        ""
      );
    }

    async webhid_write_command(e, a) {
      let l =
          arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
        u = [0, a, ...l],
        v = Array(65).fill(0);
      return (
        u.forEach((e, a) => {
          v[a] = e;
        }),
        await this.getHID().write(v),
        Array.from(await this.webhid_read_command())
      );
    }
  }

  // Export to global scope
  window.__deviceProtocolWrapper = {
    DeviceProtocolWrapper: DeviceProtocolWrapper
  };

})();
