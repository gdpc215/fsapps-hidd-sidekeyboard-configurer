/**
 * Device Models and Enumerations
 * Contains device types, key types, and configuration enums
 */

// Device/MCU model types
export const DeviceModel = {
  AT405: "AT405",
  M951: "951",
  M9800: "9800",
  M9520: "9520",
};

// Key action types
export const KeyType = {
  MouseMove: 17,          // Mouse movement action
  Standard: 32,           // Standard keyboard key
  CustomCombination: 255, // Custom key combination
};

// Auto sleep time limits
export const AutoSleepTime = {
  Min: 60,      // Minimum sleep time (seconds)
  Max: 65534,   // Maximum sleep time (seconds)
};

// Sleep duration presets
export const SleepDuration = {
  Duration0: 0,           // Disabled
  Duration1: 120,         // 2 minutes
  Duration2: 300,         // 5 minutes
  Duration3: 600,         // 10 minutes
  Duration4: 1800,        // 30 minutes
  DurationFE: "Custom",   // Custom duration
  DurationFF: 65535,      // Maximum (always sleep)
};

// Named duration presets
export const DurationPresets = {
  "2min": 120,
  "5min": 300,
  "10min": 600,
  "30min": 1800,
};

// HID usage page and usage values for device filtering
export const HID_FILTER = {
  USAGE_PAGE: 65280,  // 0xFF00 - Vendor-specific usage page
  USAGE: 2,           // Usage ID for configuration interface
  KEYBOARD_USAGE_PAGE: 1,
  KEYBOARD_USAGE: 0,
};

// Command IDs for device communication
export const Commands = {
  GET_CONFIG: 5,
  SEND_DATA: 6,
  GET_KEY_INFO: 7,
  SET_KEY_INFO: 8,
  SET_KEY_LAYOUT: 9,
  GET_LIGHT_CONFIG: 10,
  SET_LIGHT_CONFIG: 11,
  GET_MACRO_DATA: 12,
  SET_MACRO_DATA: 13,
  RESET_FACTORY: 15,
  SET_KEY_SINGLE: 16,
  SET_RGB_SINGLE: 20,
  SET_LIGHT_EFFECT: 22,
  UPDATE_START: 85,
  UPDATE_IAP: 90,
};

// Light effect modes
export const LightMode = {
  CUSTOM: 0,
  EFFECT: 1,
  // Add more modes as discovered
};

// Key mapping types (from protocol)
export const MappingType = {
  NONE: 0,
  MOUSE_BUTTON: 16,        // 0x10
  MOUSE_MOVE: 17,          // 0x11
  CUSTOM_FUNCTION: 31,     // 0x1F - Custom keyboard functions
  STANDARD_KEY: 32,        // 0x20
  MEDIA_KEY: 48,           // 0x30
  POWER_KEY: 64,           // 0x40
  MACRO: 96,               // 0x60
  COMBINATION: 112,        // 0x70
};

// Macro action types
export const MacroAction = {
  PRESS: 1,    // Key press (down)
  RELEASE: 2,  // Key release (up)
};

// Macro event types
export const MacroEventType = {
  NONE: 0,
  MOUSE_BUTTON: 1,
  KEYBOARD_KEY: 2,
  SCROLL_VERTICAL: 3,
  SCROLL_HORIZONTAL: 4,
};
