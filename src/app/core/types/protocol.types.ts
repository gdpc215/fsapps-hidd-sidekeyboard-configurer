export interface DeviceState {
  activeProfile: number;
  keys: KeyMapping[];
  lighting: LightingConfig;
}

export interface KeyMapping {
  keyIndex: number;
  type: 'keyboard' | 'media';
  usage: number;
  modifier: number;
}

export interface LightingConfig {
  mode: 'off' | 'static' | 'breath' | 'custom';
  rgb: RGB[];
}

export interface RGB {
  keyIndex: number;
  r: number;
  g: number;
  b: number;
}

export interface HidPacket {
  direction: 'IN' | 'OUT';
  reportId: number;
  data: Uint8Array;
  timestamp: number;
}

export interface DeviceKey {
  index: number;
  code: number;
  key?: string;
  label?: string;
}

export type ProtocolEvent =
  | DeviceInfoEvent
  | KeymapChunkEvent
  | LightingChunkEvent
  | UnknownEvent;

interface BaseEvent {
  command: number;
  raw: Uint8Array;
}

export interface KeymapChunkEvent extends BaseEvent {
  type: 'keymap-chunk';
  offset: number;
  entries: number[];
}

export interface LightingChunkEvent extends BaseEvent {
  type: 'lighting-chunk';
  offset: number;
  entries: number[];
}

export interface DeviceInfoEvent extends BaseEvent {
  type: 'device-info';
  vendorId: number;
  productId: number;
}

export interface UnknownEvent extends BaseEvent {
  type: 'unknown';
}