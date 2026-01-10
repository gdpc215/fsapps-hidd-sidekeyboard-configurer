/**
 * README - Decoded HID Keyboard Configuration System
 * 
 * This directory contains the decomposed and deobfuscated code from the original
 * minified JavaScript file. The code controls HID (Human Interface Device) keyboards
 * with custom configuration capabilities.
 * 
 * ## File Structure
 * 
 * ### 01-device-mappings.js
 * Contains mappings of supported devices by Vendor ID and Product ID.
 * Also includes locale/language mappings for internationalization.
 * 
 * ### 02-key-codes.js
 * USB HID keyboard key code mappings. Maps JavaScript keyboard event codes
 * to USB HID usage codes as defined in the HID Usage Tables specification.
 * 
 * ### 03-device-enums.js
 * Enumerations and constants for:
 * - Device/MCU models
 * - Key action types
 * - Sleep duration presets
 * - HID filter values
 * - Command IDs for device communication
 * - Light effect modes
 * - Macro types
 * 
 * ### 04-webhid-wrapper.js
 * WebHID API wrapper providing:
 * - Device enumeration and selection
 * - HID device communication
 * - Input report handling
 * - Device filtering by usage page/usage
 * 
 * ### 05-utilities.js
 * Helper functions for:
 * - Byte/integer conversion (little-endian)
 * - RGB/hex color conversion
 * - Buffer creation and manipulation
 * - Array chunking
 * - Delays
 * 
 * ### 06-device-protocol.js
 * Low-level device communication protocol:
 * - Command queuing system (ensures sequential execution)
 * - HID report sending/receiving
 * - Request/response handling
 * 
 * ### 07-keyboard-controller.js
 * High-level keyboard control API:
 * - Get/set keyboard configuration
 * - Read/write key mappings
 * - Read/write RGB lighting
 * - Macro management
 * - Profile management
 * - Firmware update functions
 * 
 * ### 08-macro-handler.js
 * Macro recording and playback:
 * - Encode/decode macro sequences
 * - Browser event to macro event conversion
 * - Timing/delay handling
 * 
 * ## Communication Protocol
 * 
 * ### HID Report Structure
 * All reports are 65 bytes:
 * - Byte 0: Report ID (always 0)
 * - Byte 1: Command ID
 * - Bytes 2-64: Command-specific data
 * 
 * ### Key Command IDs
 * - 5: Get configuration
 * - 6: Send/receive data (general)
 * - 7: Get key info
 * - 8: Get key layout
 * - 9: Set key layout
 * - 10: Get light config
 * - 11: Set light config
 * - 12: Get macro data
 * - 13: Set macro data
 * - 15: Reset factory settings
 * - 16: Set single key
 * - 18: Set RGB colors (batch)
 * - 19: Get RGB colors
 * - 20: Set single RGB
 * - 85: Firmware update commands
 * - 90: IAP (In-Application Programming) mode
 * 
 * ### Data Formats
 * 
 * #### Key Mapping (4 bytes per key)
 * - Byte 0: Type (32=standard key, 96=macro, 16=mouse, etc.)
 * - Byte 1: Modifier flags / Value 1
 * - Byte 2: Key code / Value 2
 * - Byte 3: Additional data / Value 3
 * 
 * #### RGB Color (3 bytes per key)
 * - Byte 0: Red (0-255)
 * - Byte 1: Green (0-255)
 * - Byte 2: Blue (0-255)
 * 
 * #### Macro Encoding
 * - First 64 bytes: Pointers to macro sequences (16-bit little-endian)
 * - Remaining bytes: Macro event data
 * 
 * Each macro event is 4 bytes:
 * - Bytes 0-1: Delay in ms (16-bit little-endian)
 * - Byte 2: Flags (bit 7: end, bit 6: action, bits 0-5: type)
 * - Byte 3: Key/button code
 * 
 * ## Usage Example
 * 
 * ```javascript
 * import { initializeKeyboard } from './07-keyboard-controller.js';
 * 
 * // Initialize connection
 * const keyboard = await initializeKeyboard();
 * 
 * // Get keyboard configuration
 * const config = await keyboard.getKeyboardConfig();
 * console.log('Firmware version:', config.firmware);
 * console.log('Battery:', config.battery + '%');
 * 
 * // Get current key layout
 * const layout = await keyboard.getKeyboardLayout();
 * const keys = await keyboard.getKeyInfos(layout.layouts.keys, 0);
 * 
 * // Change a key mapping
 * keys[0].new_type = 32; // Standard key
 * keys[0].new_code2 = 4;  // 'A' key
 * await keyboard.setKeyInfos(keys, 0);
 * 
 * // Change key color
 * keys[0].color = "#FF0000"; // Red
 * await keyboard.setKeyColorInfo(keys[0]);
 * 
 * // Get macro data
 * const macroData = await keyboard.getMacroData();
 * ```
 * 
 * ## Important Notes
 * 
 * 1. **WebHID API**: Requires HTTPS or localhost, and Chrome/Edge browser
 * 2. **Command Queuing**: Commands are queued and executed sequentially to prevent conflicts
 * 3. **Chunking**: Large data transfers are split into 56-byte chunks
 * 4. **Little-Endian**: All multi-byte values use little-endian byte order
 * 5. **Profile System**: Devices support multiple profiles (typically 4-6)
 * 6. **Layer System**: Each profile can have multiple layers
 * 
 * ## Device Support
 * 
 * This code supports various keyboard vendors:
 * - Vendor 0x36AE (13998): Primary vendor with extensive product range
 * - Vendor 0x0816 (2070-2073): Multiple keyboard models
 * - Vendor 0x05AC (1452): Apple keyboards
 * - Vendor 0x35AE (13742): Various models
 * - And many more (see 01-device-mappings.js)
 * 
 * ## Contributing
 * 
 * When modifying this code:
 * - Maintain consistent naming conventions
 * - Document protocol discoveries
 * - Test with actual hardware when possible
 * - Update this README with new findings
 */
