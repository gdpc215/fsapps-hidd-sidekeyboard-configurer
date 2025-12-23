// import { Injectable } from '@angular/core';
// import { DeviceKey } from '../models/device.spec';
// import { HidDeviceService } from './hid-device.service';

// @Injectable({
//   providedIn: 'root',
// })
// export class ProtocolService {
//   constructor(private hid: HidDeviceService) {}

//   /* ------------------------------------------------------------------
//    * Constants inferred from capture
//    * ------------------------------------------------------------------ */

//   private readonly REPORT_ID = 0x06;
//   private readonly RESPONSE_PREFIX = 0xaa;

//   /* ------------------------------------------------------------------
//    * Low-level helpers
//    * ------------------------------------------------------------------ */

//   private async send(command: number, payload: number[] = []): Promise<void> {
//     const buffer = new Uint8Array(64);
//     buffer[0] = this.REPORT_ID;
//     buffer[1] = command;

//     payload.slice(0, 62).forEach((b, i) => {
//       buffer[2 + i] = b;
//     });

//     console.log('[Protocol] send: command=', command, 'payload=', payload.slice(0, 32));
//     await this.hid.send(buffer);
//     console.log('[Protocol] send: completed for command=', command);
//   }

//   private async request(
//     command: number,
//     payload: number[] = []
//   ): Promise<Uint8Array> {
//     console.log('[Protocol] request: sending command=', command, 'payloadLen=', payload.length);
//     await this.send(command, payload);
//     const resp = await this.hid.readOnce();
//     console.log('[Protocol] request: received response len=', resp.length, 'prefix=', resp[0]);
//     return resp;
//   }

//   /* ------------------------------------------------------------------
//    * Connection / bootstrap
//    * ------------------------------------------------------------------ */

//   /**
//    * Executes the exact initialization sequence observed
//    * on the manufacturer page.
//    */
//   async initializeDevice(): Promise<void> {
//     console.log('[Protocol] initializeDevice: starting initialization sequence');
//     await this.send(0x05); // handshake
//     console.log('[Protocol] initializeDevice: handshake sent');
//     await this.send(0x0a); // capabilities query
//     console.log('[Protocol] initializeDevice: capabilities query sent');
//   }

//   /**
//    * Performs the full sequential read of device state (keys + lighting)
//    * and resolves only when the entire read sequence has completed.
//    */
//   async readAll(): Promise<DeviceKey[]> {
//     console.log('[Protocol] readAll: starting full device read');

//     await this.initializeDevice();
//     console.log('[Protocol] readAll: initialization complete');

//     const keys = await this.readKeymap();
//     console.log('[Protocol] readAll: keymap read complete, keys=', keys.length);

//     try {
//       const lighting = await this.readLighting();
//       console.log('[Protocol] readAll: lighting read complete, bytes=', lighting.length);
//     } catch (err) {
//       console.warn('[Protocol] readAll: readLighting failed', err);
//     }

//     console.log('[Protocol] readAll: full read sequence complete');
//     return keys;
//   }

//   /* ------------------------------------------------------------------
//    * Keymap reading
//    * ------------------------------------------------------------------ */

//   /**
//    * Reads the full keymap from the device.
//    * The device returns the map in fixed-size blocks.
//    */
//   async readKeymap(): Promise<DeviceKey[]> {
//     const keys: DeviceKey[] = [];

//     let offset = 0;
//     const blockSize = 0x38; // inferred from traffic

//     while (true) {
//       const response = await this.request(0x08, [
//         0x3a,
//         offset & 0xff,
//         (offset >> 8) & 0xff,
//       ]);

//       console.log('[Protocol] readKeymap: requested block at offset=', offset);
//       if (response[0] !== this.RESPONSE_PREFIX) {
//         console.log('[Protocol] readKeymap: unexpected prefix, stopping', response[0]);
//         break;
//       }

//       const data = response.slice(8);
//       console.log('[Protocol] readKeymap: block data length=', data.length);

//       if (data.every((b) => b === 0x00)) {
//         console.log('[Protocol] readKeymap: empty block, finishing read');
//         break;
//       }

//       for (let i = 0; i < data.length; i += 2) {
//         const code = data[i] | (data[i + 1] << 8);

//         if (code === 0x0000) continue;

//         const key = {
//           id: offset + i / 2,
//           label: this.decodeKeyCode(code),
//         } as DeviceKey;
//         console.log('[Protocol] readKeymap: found key', key);
//         keys.push(key);
//       }

//       offset += blockSize;
//     }

//     return keys;
//   }

//   /* ------------------------------------------------------------------
//    * Lighting reading
//    * ------------------------------------------------------------------ */

//   async readLighting(): Promise<number[]> {
//     const colors: number[] = [];

//     let offset = 0;

//     while (true) {
//       const response = await this.request(0x13, [
//         0x3a,
//         offset & 0xff,
//         (offset >> 8) & 0xff,
//       ]);

//       console.log('[Protocol] readLighting: requested block at offset=', offset);
//       if (response[0] !== this.RESPONSE_PREFIX) {
//         console.log('[Protocol] readLighting: unexpected prefix, stopping', response[0]);
//         break;
//       }

//       const data = response.slice(8);
//       console.log('[Protocol] readLighting: block data length=', data.length);

//       if (data.every((b) => b === 0x00)) {
//         console.log('[Protocol] readLighting: empty block, finishing read');
//         break;
//       }

//       colors.push(...data);
//       offset += data.length;
//     }

//     return colors;
//   }

//   /* ------------------------------------------------------------------
//    * Writeback – keymap
//    * ------------------------------------------------------------------ */

//   /**
//    * Writes a single key remap to the device.
//    * Used by ApplyChangesComponent.
//    */
//   async writeKeymapChange(
//     keyId: number,
//     newCode: number
//   ): Promise<void> {
//     const payload = [
//       0x3a,
//       keyId & 0xff,
//       (keyId >> 8) & 0xff,
//       newCode & 0xff,
//       (newCode >> 8) & 0xff,
//     ];

//     console.log('[Protocol] writeKeymapChange: keyId=', keyId, 'newCode=', newCode);
//     await this.send(0x09, payload);
//     console.log('[Protocol] writeKeymapChange: sent');
//   }

//   /**
//    * Commits all pending keymap changes.
//    */
//   async commitKeymap(): Promise<void> {
//     console.log('[Protocol] commitKeymap: committing keymap');
//     await this.send(0x0c, [0x38]);
//     console.log('[Protocol] commitKeymap: commit sent');
//   }

//   /* ------------------------------------------------------------------
//    * Writeback – lighting
//    * ------------------------------------------------------------------ */

//   async writeLightingBlock(
//     offset: number,
//     data: number[]
//   ): Promise<void> {
//     const payload = [
//       0x3a,
//       offset & 0xff,
//       (offset >> 8) & 0xff,
//       ...data,
//     ];

//     console.log('[Protocol] writeLightingBlock: offset=', offset, 'dataLen=', data.length);
//     await this.send(0x14, payload);
//     console.log('[Protocol] writeLightingBlock: sent');
//   }

//   async commitLighting(): Promise<void> {
//     console.log('[Protocol] commitLighting: committing lighting');
//     await this.send(0x15);
//     console.log('[Protocol] commitLighting: commit sent');
//   }

//   /* ------------------------------------------------------------------
//    * Decoding helpers
//    * ------------------------------------------------------------------ */

//   /**
//    * Translates raw device key codes to labels.
//    * This mapping was extracted from the manufacturer JS.
//    */
//   private decodeKeyCode(code: number): string {
//     switch (code) {
//       case 0x0013:
//         return 'EMPTY';
//       case 0x2001:
//         return 'A';
//       case 0x2004:
//         return 'B';
//       case 0x2019:
//         return 'ENTER';
//       case 0x2016:
//         return 'ESC';
//       case 0x205d:
//         return 'F1';
//       case 0x205e:
//         return 'F2';
//       case 0x205f:
//         return 'F3';
//       case 0x2060:
//         return 'F4';
//       case 0x2061:
//         return 'F5';
//       case 0x2062:
//         return 'F6';
//       default:
//         const hex = `0x${code.toString(16)}`;
//         console.log('[Protocol] decodeKeyCode: unknown code=', hex);
//         return hex;
//     }
//   }
// }
