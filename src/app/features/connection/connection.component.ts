import { CommonModule } from '@angular/common';
import { Component, computed, Signal } from '@angular/core';
import { Router } from '@angular/router';

import { HidDeviceService } from '../../core/services/hid-device.service';
import { KeyboardModelService } from '../../core/services/keyboard-model.service';

@Component({
  selector: 'app-connection',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './connection.component.html'
})
export class ConnectionComponent {
  isConnected!: Signal<boolean>;
  isSupported!: Signal<boolean>;
  deviceInfo!: HIDDevice;

  constructor(
    private hidService: HidDeviceService,
    private keyboardModel: KeyboardModelService,
    private router: Router
  ) {
    this.isConnected = this.hidService.isConnected;
    this.deviceInfo = this.hidService.device;
    this.isSupported = computed(() => this.hidService.isWebHIDSupported());
  }

  changeKey(i: number, usage: number) {
    this.keyboardModel.remapKey({
      keyIndex: i,
      type: 'keyboard',
      usage,
      modifier: 0
    });
  }

  async connectDevice(): Promise<void> {
    try {
      // protocol.initialize() will call HidDeviceService.connect(),
      // so avoid calling connect() twice which triggers the device picker twice.
      await this.keyboardModel.connect();

      if (this.isConnected()) {
        this.router.navigate(['/config/keys']);
      }
    } catch (error) {
      console.error('Failed to connect device:', error);
    }
  }

  async tryAuthorizedDevices(): Promise<void> {
    // const devices = await this.hidService.getDevices();
    // if (devices.length > 0) {
    //   await this.hidService.connectToDevice(devices[0]);
    //   this.router.navigate(['/config/keys']);
    // }
  }

  disconnect(): void {
    // this.hidService.disconnect();
  }
}
