import { Injectable, signal } from '@angular/core';
import { vendorDevicesFilters } from '../constants/filters.constants';
import { HidPacket } from '../types/protocol.types';

@Injectable({ providedIn: 'root' })
export class HidDeviceService {
  private inputQueue: { timestamp: number; data: Uint8Array }[] = [];
  private resolverQueue: ((data: Uint8Array) => void)[] = [];
  device!: HIDDevice;
  private packets: HidPacket[] = [];

  private doLog: boolean = false;
  private readonly READ_TIMEOUT_MS = 200;

  isConnected = signal<boolean>(false);

  isWebHIDSupported(): boolean { return 'hid' in navigator; }

  async connect(): Promise<void> {
    const devices = await navigator.hid.requestDevice({
      filters: vendorDevicesFilters
      // filters: [{ usagePage: 0xff00 }]
    });

    if (!devices.length) {
      throw new Error('No HID device selected');
    }

    this.device = devices[0];
    await this.device.open();
    // mark as connected for UI consumers
    this.isConnected.set(true);
    this.device.addEventListener(
      'inputreport',
      (event: HIDInputReportEvent) => {
        const data = new Uint8Array(event.data.buffer);
        this.logPacket('IN', data);

        // persist raw packet
        try {
          this.packets.push({
            direction: 'IN',
            reportId: (event as any).reportId ?? 0,
            data: new Uint8Array(data),
            timestamp: Date.now()
          });
        } catch {}

        if (this.resolverQueue.length) {
          this.resolverQueue.shift()!(data);
        } else {
          this.inputQueue.push({ timestamp: Date.now(), data });
        }
      }
    );

  }

  async send(data: Uint8Array): Promise<void> {
    if (data.length !== 64) {
      throw new Error('Reports must be 64 bytes');
    }
    this.logPacket('OUT', data);

    // persist OUT packet
    try {
      this.packets.push({
        direction: 'OUT',
        reportId: 0,
        data: new Uint8Array(data),
        timestamp: Date.now()
      });
    } catch {}

    // Clear resolver queue and old cached reports before sending
    this.resolverQueue = [];
    this.fastForwardCache(Date.now());

    await this.device.sendReport(0, new Uint8Array(Array.from(data)));
  }

  getCapturedPackets(): readonly HidPacket[] {
    return this.packets;
  }


  async read(): Promise<Uint8Array> {
    // Reset resolver queue to prevent callback buildup
    this.resolverQueue = [];

    if (this.inputQueue.length) {
      return this.inputQueue.shift()!.data;
    }

    // Race between actual data and timeout
    const result = await Promise.race([
      new Promise<Uint8Array>(resolve => {
        this.resolverQueue.push(resolve);
      }),
      new Promise<Uint8Array>(resolve => {
        setTimeout(() => resolve(new Uint8Array(0)), this.READ_TIMEOUT_MS);
      })
    ]);
    
    // Clear any dangling resolvers after timeout to prevent memory leaks
    this.resolverQueue = [];
    return result;
  }

  /**
   * Discard cached reports older than the given timestamp
   */
  fastForwardCache(timestamp: number): void {
    while (this.inputQueue.length > 0) {
      if (this.inputQueue[0].timestamp < timestamp) {
        this.inputQueue.shift();
      } else {
        break;
      }
    }
  }

  buildPacket(bytes: number[]): Uint8Array {
    const buf = new Uint8Array(64);
    buf.set(bytes);
    return buf;
  }

  private logPacket(direction: 'OUT' | 'IN', data: Uint8Array) {
    if (!this.doLog) return;
    console.log(
      `[${direction}]`,
      Array.from(data).map(b => b.toString(16).padStart(2, '0')).join(' ')
    );
  }

}
