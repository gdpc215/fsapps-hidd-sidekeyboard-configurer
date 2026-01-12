import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { KeyOverlay } from '../../core/models/device.spec';
import { KeyboardModelService } from '../../core/services/keyboard-model.service';


@Component({
  selector: 'app-keymap-editor',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './keymap-editor.component.html'
})
export class KeymapEditorComponent implements OnInit {
  // Mapping from physical button ID (0-15) to device keymap index
  // The device stores the 16 physical buttons at indices 29-44
  private readonly BUTTON_TO_DEVICE_INDEX: { [key: number]: number } = {
    0: 29, 1: 30, 2: 31, 3: 32, 4: 33,
    5: 34, 6: 35, 7: 36, 8: 37, 9: 38,
    10: 39, 11: 40, 12: 41,
    13: 42, 14: 43, 15: 44
  };

  // layout approximating manufacturer's image positions (percent values)
  // Expanded to match the visual rows and knob positions on keyboard10n2.png
  keysLayout: KeyOverlay[] = [
    // left cluster: 10 buttons (2 rows x 5)
    { id: 0, left: 12.80, top: 33.7, width: 6, height: 19 },
    { id: 1, left: 23.00, top: 33.7, width: 6, height: 19 },
    { id: 2, left: 33.30, top: 33.7, width: 6, height: 19 },
    { id: 3, left: 43.73, top: 33.7, width: 6, height: 19 },
    { id: 4, left: 54.10, top: 33.7, width: 6, height: 19 },

    { id: 5, left: 12.80, top: 62.7, width: 6, height: 19 },
    { id: 6, left: 23.00, top: 62.7, width: 6, height: 19 },
    { id: 7, left: 33.30, top: 62.7, width: 6, height: 19 },
    { id: 8, left: 43.73, top: 62.7, width: 6, height: 19 },
    { id: 9, left: 54.10, top: 62.7, width: 6, height: 19 },

    // right cluster: two rows of 3 buttons each around the knobs
    // upper knob row: left, center (slightly lowered), right
    { id: 10, left: 68, top: 44, width: 10, height: 8 },
    { id: 11, left: 79, top: 51, width: 10, height: 8 },
    { id: 12, left: 90, top: 44, width: 10, height: 8 },

    // lower knob row: left, center (slightly lowered), right
    { id: 13, left: 68, top: 85, width: 10, height: 8 },
    { id: 14, left: 79, top: 92, width: 10, height: 8 },
    { id: 15, left: 90, top: 85, width: 10, height: 8 }
  ];

  usagePage = 0;
  usage = 0;

  selectedKey: number | null = null;

  mappings = new Map<number, any>();
  keyLabels = new Map<number, string>();
  actualKeyContents: any[] = [];
  isRefreshing = false;

  // Profile management
  currentProfile: number = 0;
  profileCount: number = 6;
  profiles: number[] = [];

  constructor(
    private keyboard: KeyboardModelService,
    private router: Router
  ) { }

  async ngOnInit() {
    // Check if device is connected, redirect if not
    if (!this.keyboard.isConnected()) {
      await this.router.navigate(['/connection']);
      return;
    }

    // If connected but no data loaded yet, fetch it
    if (!this.keyboard.hasData()) {
      this.isRefreshing = true;
      try {
        await this.keyboard.connect();
      } catch (error) {
        console.error('Failed to load device data:', error);
        await this.router.navigate(['/connection']);
        return;
      } finally {
        this.isRefreshing = false;
      }
    }

    // Subscribe to state changes and update labels immediately
    this.keyboard.getState().subscribe((state: any) => {
      this.updateKeyLabels();
    });
    
    // Update labels immediately with current data
    this.updateKeyLabels();
    
    // Initialize profile info
    this.currentProfile = this.keyboard.getCurrentProfile();
    this.profileCount = this.keyboard.getProfileCount();
    this.profiles = Array.from({ length: this.profileCount }, (_, i) => i);
  }

  private async updateKeyLabels() {
    // Get key layout with display labels from the already-loaded data
    this.actualKeyContents = this.keyboard.getKeyLayout();
    
    console.log('updateKeyLabels - actualKeyContents:', this.actualKeyContents);
    
    // Rebuild label map for UI rendering
    this.keyLabels.clear();
    for (const k of this.actualKeyContents) {
      if (typeof k.index === 'number') {
        this.keyLabels.set(k.index, k.displayLabel || 'None');
        console.log(`Set key ${k.index} label to: ${k.displayLabel}`);
      }
    }
    
    console.log('keyLabels Map:', Array.from(this.keyLabels.entries()));
  }

  async refreshDeviceData() {
    this.isRefreshing = true;
    try {
      await this.keyboard.connect(this.currentProfile);
      this.updateKeyLabels();
      console.log('Device data refreshed successfully');
    } catch (error) {
      console.error('Failed to refresh device data:', error);
      // Redirect to connection page if device is disconnected or unreadable
      await this.router.navigate(['/connection']);
    } finally {
      this.isRefreshing = false;
    }
  }

  async switchToProfile(profileIndex: number) {
    if (profileIndex === this.currentProfile) return;
    
    this.isRefreshing = true;
    try {
      await this.keyboard.switchProfile(profileIndex);
      this.currentProfile = profileIndex;
      this.updateKeyLabels();
      console.log(`Switched to profile ${profileIndex + 1}`);
    } catch (error) {
      console.error('Failed to switch profile:', error);
    } finally {
      this.isRefreshing = false;
    }
  }

  getLabel(keyId: number): string {
    const m = this.mappings.get(keyId);
    if (!m) return '—';
    return `0x${m.usage.toString(16)}`;
  }

  getLabelText(buttonId: number): string {
    // Map physical button ID to device keymap index
    const deviceIndex = this.BUTTON_TO_DEVICE_INDEX[buttonId];
    if (deviceIndex === undefined) return 'None';
    
    const l = this.keyLabels.get(deviceIndex);
    if (l === undefined) return 'None';
    return l === '' ? 'None' : l;
  }

  selectKey(id: number) {
    this.selectedKey = id;
    const entry = this.keyboard.getKeyMapping(id);
    if (entry) {
      this.usagePage = entry.modifier;
      this.usage = entry.usage;
    } else {
      this.usagePage = 0;
      this.usage = 0;
    }
  }

  isSelected(id: number): boolean {
    return id === this.selectedKey;
  }
}


