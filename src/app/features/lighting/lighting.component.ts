import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { KeyOverlay } from '../../core/models/device.spec';
import { KeyboardModelService } from '../../core/services/keyboard-model.service';

interface LightingConfig {
  type: number;
  mode: number;
  brightness: number;
  speed: number;
  direction: number;
  color: number;
  singleColorIndex: number;
  h: number;
  s: number;
  v: number;
}

interface KeyColor {
  index: number;
  color: string;
}

@Component({
  selector: 'app-lighting',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './lighting.component.html'
})
export class LightingComponent implements OnInit {
  // Lighting configuration
  lightingConfig: LightingConfig | null = null;
  
  // Color picker values
  currentEffectColor = '#ff0000';
  rgbR = 255;
  rgbG = 0;
  rgbB = 0;
  
  // Key colors for display
  keyColors = new Map<number, string>();
  
  // Loading state
  isLoading = false;
  
  // Available lighting modes
  lightingModes = [
    { id: 0, name: 'Light Off', label: 'Luz apagada' },
    { id: 1, name: 'Static', label: 'Estático' },
    { id: 2, name: 'Breath', label: 'Aliento' },
    { id: 3, name: 'TrigSpeed Reverse', label: 'TrigSpeed Reverse' },
    { id: 6, name: 'Spectrum', label: 'Espectro' },
    { id: 5, name: 'UserLight', label: 'Luz de usuario' }
  ];

  // Keyboard layout - same as keymap editor
  keysLayout: KeyOverlay[] = [
    // Top row
    { id: 0, left: 12.80, top: 33.7, width: 6, height: 19 },
    { id: 1, left: 23.00, top: 33.7, width: 6, height: 19 },
    { id: 2, left: 33.30, top: 33.7, width: 6, height: 19 },
    { id: 3, left: 43.73, top: 33.7, width: 6, height: 19 },
    { id: 4, left: 54.10, top: 33.7, width: 6, height: 19 },
    // Bottom row
    { id: 5, left: 12.80, top: 62.7, width: 6, height: 19 },
    { id: 6, left: 23.00, top: 62.7, width: 6, height: 19 },
    { id: 7, left: 33.30, top: 62.7, width: 6, height: 19 },
    { id: 8, left: 43.73, top: 62.7, width: 6, height: 19 },
    { id: 9, left: 54.10, top: 62.7, width: 6, height: 19 },
    // Right cluster top
    { id: 10, left: 68, top: 44, width: 10, height: 8 },
    { id: 11, left: 79, top: 51, width: 10, height: 8 },
    { id: 12, left: 90, top: 44, width: 10, height: 8 },
    // Right cluster bottom
    { id: 13, left: 68, top: 85, width: 10, height: 8 },
    { id: 14, left: 79, top: 92, width: 10, height: 8 },
    { id: 15, left: 90, top: 85, width: 10, height: 8 }
  ];

  constructor(
    private keyboard: KeyboardModelService,
    private router: Router
  ) {}

  async ngOnInit() {
    // Check if device is connected, redirect if not
    if (!this.keyboard.isConnected()) {
      await this.router.navigate(['/connection']);
      return;
    }
    await this.fetchLightingData();
  }

  async fetchLightingData() {
    this.isLoading = true;
    try {
      // Fetch lighting configuration
      this.lightingConfig = await this.keyboard.getLightConfig();
      
      // Update color picker based on current config
      this.updateColorPickerFromHSV();
      
      // Fetch per-key colors
      await this.fetchKeyColors();
      
      console.log('💡 Lighting configuration loaded:', this.lightingConfig);
    } catch (error) {
      console.error('Failed to fetch lighting data:', error);
      // Redirect to connection page if device is disconnected or unreadable
      await this.router.navigate(['/connection']);
    } finally {
      this.isLoading = false;
    }
  }

  async fetchKeyColors() {
    try {
      const keysWithColors = await this.keyboard.getKeysWithRgb(16, 0);
      
      this.keyColors.clear();
      keysWithColors.forEach(k => {
        this.keyColors.set(k.index, k.color);
      });
    } catch (error) {
      console.error('Failed to fetch key colors:', error);
      // Redirect to connection page if device is disconnected or unreadable
      await this.router.navigate(['/connection']);
    }
  }

  updateColorPickerFromHSV() {
    if (!this.lightingConfig) return;
    
    const { h, s, v } = this.lightingConfig;
    const rgb = this.hsvToRgb(h, s / 100, v / 100);
    
    this.rgbR = rgb.r;
    this.rgbG = rgb.g;
    this.rgbB = rgb.b;
    this.currentEffectColor = `#${rgb.r.toString(16).padStart(2, '0')}${rgb.g.toString(16).padStart(2, '0')}${rgb.b.toString(16).padStart(2, '0')}`;
  }

  onRgbChange() {
    this.currentEffectColor = `#${this.rgbR.toString(16).padStart(2, '0')}${this.rgbG.toString(16).padStart(2, '0')}${this.rgbB.toString(16).padStart(2, '0')}`;
  }

  onColorPickerChange(event: Event) {
    const hex = (event.target as HTMLInputElement).value;
    this.currentEffectColor = hex;
    this.rgbR = parseInt(hex.slice(1, 3), 16);
    this.rgbG = parseInt(hex.slice(3, 5), 16);
    this.rgbB = parseInt(hex.slice(5, 7), 16);
  }

  getKeyColor(keyId: number): string {
    if (this.isUserLightMode()) {
      // Use per-key custom colors
      return this.keyColors.get(keyId) || '#000000';
    } else {
      // Use effect color for all keys
      return this.currentEffectColor;
    }
  }

  isUserLightMode(): boolean {
    return this.lightingConfig?.mode === 5 || this.lightingConfig?.mode === 7;
  }

  isSelectedMode(modeId: number): boolean {
    return this.lightingConfig?.mode === modeId;
  }

  getModeName(modeId: number | undefined): string {
    if (modeId === undefined) return 'Unknown';
    const mode = this.lightingModes.find(m => m.id === modeId);
    return mode ? mode.name : 'Unknown';
  }

  getModeButtonClass(modeId: number): string {
    const baseClass = 'px-4 py-3 rounded transition-colors border-2 ';
    if (this.isSelectedMode(modeId)) {
      return baseClass + 'bg-blue-600 text-white border-blue-700 font-semibold';
    }
    return baseClass + 'bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300';
  }

  async selectMode(modeId: number) {
    console.log(`Selecting mode: ${modeId}`);
    // TODO: Implement mode change (will do this in save functionality)
  }

  // HSV to RGB conversion
  private hsvToRgb(h: number, s: number, v: number): { r: number; g: number; b: number } {
    const c = v * s;
    const x = c * (1 - Math.abs((h / 60) % 2 - 1));
    const m = v - c;
    
    let r = 0, g = 0, b = 0;
    
    if (h >= 0 && h < 60) {
      r = c; g = x; b = 0;
    } else if (h >= 60 && h < 120) {
      r = x; g = c; b = 0;
    } else if (h >= 120 && h < 180) {
      r = 0; g = c; b = x;
    } else if (h >= 180 && h < 240) {
      r = 0; g = x; b = c;
    } else if (h >= 240 && h < 300) {
      r = x; g = 0; b = c;
    } else if (h >= 300 && h < 360) {
      r = c; g = 0; b = x;
    }
    
    return {
      r: Math.round((r + m) * 255),
      g: Math.round((g + m) * 255),
      b: Math.round((b + m) * 255)
    };
  }
}
