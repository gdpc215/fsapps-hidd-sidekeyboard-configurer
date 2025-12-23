// import { Injectable, signal } from '@angular/core';
// import { vendorDevicesFilters } from '../constants/filters.constants';

// @Injectable({
//   providedIn: 'root',
// })
// export class HidDeviceService {
//   private device: HIDDevice | null = null;

//   private readonly REPORT_ID = 0x06;
//   private readonly REPORT_SIZE = 64;

//   isConnected = signal<boolean>(false);
//   private inputQueue: Uint8Array[] = [];
//   private readonly resolverQueue: Array<(d: Uint8Array) => void> = [];

//   isWebHIDSupported(): boolean { return 'hid' in navigator; }

//   /* -------------------------------------------------------------
//    * Device selection / connection
//    * ------------------------------------------------------------- */

//   async requestDevice(): Promise<void> {
//     console.log('[HID] requestDevice: starting device selection');
//     const devices = await navigator.hid.requestDevice({
//       filters: vendorDevicesFilters
//     });

//     console.log('[HID] requestDevice: navigator.hid.requestDevice resolved', devices);

//     if (!devices || devices.length === 0) {
//       throw new Error('No HID device selected');
//     }

//     this.device = devices[0];

//     console.log('[HID] requestDevice: selected device', this.device?.productName, this.device?.vendorId, this.device?.productId);

//     if (!this.device.opened) {
//       console.log('[HID] requestDevice: opening device');
//       await this.device.open();
//       console.log('[HID] requestDevice: device opened');
//     }

//     // mark connected for consumers
//     this.isConnected.set(true);
//     console.log('[HID] requestDevice: isConnected set to true');

//     // Buffer incoming input reports so callers can `await readOnce()`
//     this.device.addEventListener('inputreport', (event: any) => {
//       const data = new Uint8Array(event.data.buffer);
//       this.logIn(data);

//       if (this.resolverQueue.length) {
//         const resolve = this.resolverQueue.shift()!;
//         resolve(data);
//       } else {
//         this.inputQueue.push(data);
//       }
//     });
//   }

//   async reconnectIfNeeded(): Promise<void> {
//     if (!this.device) {
//       console.log('[HID] reconnectIfNeeded: no device available');
//       throw new Error('No device available');
//     }

//     if (!this.device.opened) {
//       console.log('[HID] reconnectIfNeeded: device not opened, opening');
//       await this.device.open();
//       console.log('[HID] reconnectIfNeeded: device opened');
//     } else {
//       console.log('[HID] reconnectIfNeeded: device already opened');
//     }
//   }

//   /* -------------------------------------------------------------
//    * Low-level send / receive
//    * ------------------------------------------------------------- */

//   async send(buffer: Uint8Array): Promise<void> {
//     if (!this.device) {
//       console.log('[HID] send: no device connected');
//       throw new Error('Device not connected');
//     }

//     await this.reconnectIfNeeded();

//     if (buffer.length !== this.REPORT_SIZE) {
//       throw new Error('Invalid report size');
//     }

//     console.log('[HID] send: sending report', { reportId: this.REPORT_ID, length: buffer.length, cmd: buffer[1] });
//     this.logOut(buffer);

//     const data = buffer.slice(1);

//     try {
//       await this.device.sendReport(this.REPORT_ID, data);
//       console.log('[HID] send: sendReport completed');
//     } catch (err: any) {
//       console.warn('[HID] send: sendReport failed', err?.message || err);

//       try {
//         console.log('[HID] send: dumping device.collections for diagnosis', (this.device as any)?.collections);
//       } catch {}

//       // Some devices/platforms may not accept output reports via sendReport;
//       // try feature report as a safe fallback before surfacing the error.
//       try {
//         await this.device.sendFeatureReport(this.REPORT_ID, data);
//         console.log('[HID] send: sendFeatureReport completed (fallback)');
//         return;
//       } catch (featErr) {
//         console.error('[HID] send: sendFeatureReport also failed', featErr);
//         throw err;
//       }
//     }
//   }

//   /**
//    * Waits for exactly one input report and resolves.
//    */
//   readOnce(): Promise<Uint8Array> {
//     console.log('[HID] readOnce: waiting for single input report');
//     if (this.inputQueue.length) {
//       return Promise.resolve(this.inputQueue.shift()!);
//     }

//     return new Promise((resolve) => {
//       this.resolverQueue.push(resolve);
//     });
//   }

//   /* -------------------------------------------------------------
//    * Logging helpers
//    * ------------------------------------------------------------- */

//   private logOut(buffer: Uint8Array): void {
//     const hex = Array.from(buffer)
//       .map((b) => b.toString(16).padStart(2, '0'))
//       .join(' ');

//     console.log('[OUT]', hex);
//   }

//   private logIn(buffer: Uint8Array): void {
//     const hex = Array.from(buffer)
//       .map((b) => b.toString(16).padStart(2, '0'))
//       .join(' ');

//     console.log('[IN]', hex);
//   }

//   /* -------------------------------------------------------------
//    * Teardown
//    * ------------------------------------------------------------- */

//   async close(): Promise<void> {
//     console.log('[HID] close: closing device if open');
//     if (this.device?.opened) {
//       await this.device.close();
//       console.log('[HID] close: device closed');
//     }

//     this.device = null;
//     // clear buffered state
//     this.inputQueue = [];
//     this.resolverQueue.splice(0, this.resolverQueue.length);
//     this.isConnected.set(false);
//     console.log('[HID] close: device reference cleared and buffers flushed');
//   }
// }
