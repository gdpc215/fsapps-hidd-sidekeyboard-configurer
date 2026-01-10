import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KeyOverlay } from '../../core/models/device.spec';
import { KeyboardModelService } from '../../core/services/keyboard-model.service';


@Component({
  selector: 'app-keymap-editor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './keymap-editor.component.html'
})
export class KeymapEditorComponent implements OnInit {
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

  constructor(private keyboard: KeyboardModelService) { }

  ngOnInit() {
    this.keyboard.getState().subscribe((state: any) => {
      this.updateKeyLabels();
    });
  }

  private updateKeyLabels() {
    // Get manufacturer-preferred key contents with full diagnostic info
    this.actualKeyContents = this.keyboard.getActualKeyContents();
    
    // Rebuild label map for UI rendering
    this.keyLabels.clear();
    for (const k of this.actualKeyContents) {
      if (typeof k.index === 'number') this.keyLabels.set(k.index, k.displayLabel || '');
    }
  }

  async refreshDeviceData() {
    this.isRefreshing = true;
    try {
      await this.keyboard.connect();
      this.updateKeyLabels();
      console.log('Device data refreshed successfully');
    } catch (error) {
      console.error('Failed to refresh device data:', error);
    } finally {
      this.isRefreshing = false;
    }
  }

  getLabel(keyId: number): string {
    const m = this.mappings.get(keyId);
    if (!m) return '—';
    return `0x${m.usage.toString(16)}`;
  }

  getLabelText(id: number): string {
    const l = this.keyLabels.get(id);
    if (l === undefined) return String(id);
    return l === '' ? '' : l;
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

  // assign() {
  //   if (this.selectedKey == null) return;
  //   this.keyboard.remapKey({
  //     keyIndex: this.selectedKey, 
  //     usagePage: this.usagePage,
  //     usage: this.usage
  //   });
  // }

  // clear(): void {
  //   if (this.selectedKey === null) return;
  //   this.keyboard.clearKeyMapping(this.selectedKey);
  // }

  isSelected(id: number): boolean {
    return id === this.selectedKey;
  }
}


