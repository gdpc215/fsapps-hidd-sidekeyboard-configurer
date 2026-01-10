/**
 * Macro Data Handling
 * Encodes and decodes macro sequences
 */

import { KEY_CODES, MOUSE_BUTTON_NAMES } from './02-key-codes.js';
import { MacroAction, MacroEventType } from './03-device-enums.js';
import { bytesToUint16, uint16ToBytes } from './05-utilities.js';

/**
 * Gets the display name for a key code
 * @param {number} code - Key code
 * @param {number} type - Event type
 * @returns {string} Display name
 */
const getKeyName = (code, type) => {
  if (type === 1) {
    // Mouse button
    return MOUSE_BUTTON_NAMES[code] || `Mouse Button ${code}`;
  }
  
  if (type === 3) {
    // Scroll vertical
    return code === 255 ? "Scroll Down" : "Scroll Up";
  }
  
  if (type === 4) {
    // Scroll horizontal
    return code === 255 ? "Scroll Left" : "Scroll Right";
  }
  
  // Find keyboard key by value
  const keyEntry = Object.entries(KEY_CODES).find(([_, value]) => value === code);
  return keyEntry ? keyEntry[0] : `Key ${code}`;
};

/**
 * Decodes macro data from raw bytes
 * @param {Array} rawData - Raw macro data (4096 bytes)
 * @param {Array} macroSlots - Array of macro slot objects to populate
 * @returns {Array} Updated macro slots with decoded sequences
 */
export const decodeMacroData = (rawData, macroSlots) => {
  return macroSlots.map((slot, slotIndex) => {
    // Get pointer to macro data
    const pointerLow = rawData[slotIndex * 2];
    const pointerHigh = rawData[slotIndex * 2 + 1];
    
    // Empty or invalid pointer
    if ((pointerLow === 255 && pointerHigh === 255) || pointerLow === 0) {
      return slot;
    }
    
    const pointer = bytesToUint16([pointerLow, pointerHigh]);
    
    // Pointer out of range
    if (pointer > 4096) {
      return slot;
    }
    
    const sequence = [];
    let currentOffset = pointer;
    let isEnd = false;
    
    // Parse macro sequence
    do {
      const delayLow = rawData[currentOffset];
      const delayHigh = rawData[currentOffset + 1];
      const delay = bytesToUint16([delayLow, delayHigh]);
      
      const flags = rawData[currentOffset + 2];
      const keyCode = rawData[currentOffset + 3];
      
      // Determine event type from flags
      let eventType = 1; // Default: mouse button
      const typeBits = flags & 0x3F;
      
      if (typeBits === 2) eventType = 2; // Keyboard key
      else if (typeBits === 4) eventType = 3; // Scroll vertical
      else if (typeBits === 5) eventType = 4; // Scroll horizontal
      
      // Determine action (press/release)
      const action = (flags >> 6) & 1 ? MacroAction.PRESS : MacroAction.RELEASE;
      
      // Add event to sequence
      sequence.push({
        name: getKeyName(keyCode, eventType),
        code: keyCode,
        type: eventType,
        action: action,
        delay: delay,
      });
      
      // Check if this is the last event
      isEnd = !!((flags >> 7) & 1) || flags === 0;
      
      currentOffset += 4;
    } while (!isEnd);
    
    return {
      ...slot,
      list: sequence,
    };
  });
};

/**
 * Encodes macro sequences into raw byte array
 * @param {Array} macroSlots - Array of macro slot objects with sequences
 * @returns {Array} Encoded macro data (4096 bytes)
 */
export const encodeMacroData = (macroSlots) => {
  // Initialize with pointers (first 64 bytes, one per macro slot)
  // followed by data area
  const buffer = Array(64).fill(255).concat(Array(4032).fill(0));
  let dataOffset = 64; // Data starts after pointer table
  
  macroSlots.forEach((slot, slotIndex) => {
    if (slot.list.length === 0) {
      return; // Empty slot
    }
    
    // Write pointer to this macro's data
    const pointerBytes = uint16ToBytes(dataOffset);
    buffer[slotIndex * 2] = pointerBytes[0];
    buffer[slotIndex * 2 + 1] = pointerBytes[1];
    
    // Encode each event in the sequence
    slot.list.forEach((event, eventIndex) => {
      let flags = 0;
      
      // Set action bit
      if (event.action === MacroAction.PRESS) {
        flags |= 0x40; // Bit 6
      }
      
      // Set type bits
      if (event.type === 1) flags |= 0x03; // Mouse button
      else if (event.type === 2) flags |= 0x02; // Keyboard
      else if (event.type === 3) flags |= 0x04; // Scroll V
      else if (event.type === 4) flags |= 0x05; // Scroll H
      
      // Set end bit if last event
      if (eventIndex === slot.list.length - 1) {
        flags |= 0x80; // Bit 7
      }
      
      // Write event data (4 bytes per event)
      const delayBytes = uint16ToBytes(event.delay || 0);
      buffer[dataOffset + eventIndex * 4 + 0] = delayBytes[0];
      buffer[dataOffset + eventIndex * 4 + 1] = delayBytes[1];
      buffer[dataOffset + eventIndex * 4 + 2] = flags;
      buffer[dataOffset + eventIndex * 4 + 3] = event.code;
    });
    
    dataOffset += slot.list.length * 4;
  });
  
  return buffer;
};

/**
 * Creates a macro event from a browser event
 * @param {Event} event - Keyboard, mouse, or wheel event
 * @returns {Object} Macro event object
 */
export const createMacroEventFromBrowserEvent = (event) => {
  if (event instanceof WheelEvent) {
    let name = "Scroll";
    let code = 0;
    let type = 0;
    
    if (event.deltaX === 0) {
      name = event.deltaY < 0 ? "Scroll Up" : "Scroll Down";
      code = event.deltaY < 0 ? 1 : 255;
      type = MacroEventType.SCROLL_VERTICAL;
    } else if (event.deltaY === 0) {
      name = event.deltaX > 0 ? "Scroll Right" : "Scroll Left";
      code = event.deltaX > 0 ? 255 : 1;
      type = MacroEventType.SCROLL_HORIZONTAL;
    }
    
    return {
      name,
      code,
      type,
      action: MacroAction.RELEASE, // Scroll is instant
    };
  }
  
  if (event instanceof MouseEvent) {
    const buttonNames = [
      "Mouse L-Button",
      "Mouse M-Button",
      "Mouse R-Button",
      "Mouse Backward",
      "Mouse Forward",
    ];
    
    const name = buttonNames[event.button] || `Mouse Button ${event.button}`;
    
    let code = 0;
    switch (event.button) {
      case 0: code = 1; break;  // Left
      case 1: code = 4; break;  // Middle
      case 2: code = 2; break;  // Right
      case 3: code = 16; break; // Back
      case 4: code = 8; break;  // Forward
    }
    
    return {
      name,
      code,
      type: MacroEventType.MOUSE_BUTTON,
      action: event.type === "mousedown" ? MacroAction.PRESS : MacroAction.RELEASE,
    };
  }
  
  // Keyboard event
  return {
    name: event.key.toUpperCase(),
    code: KEY_CODES[event.code] || 0,
    type: MacroEventType.KEYBOARD_KEY,
    action: event.type === "keydown" ? MacroAction.PRESS : MacroAction.RELEASE,
  };
};

/**
 * Adds timing information to a macro sequence
 * @param {Array} sequence - Current sequence
 * @param {Event} newEvent - New event to add
 * @param {number} timestamp - Current timestamp
 * @param {number} customDelay - Optional custom delay
 * @returns {Array} Updated sequence
 */
export const addMacroEventWithTiming = (sequence, newEvent, timestamp, customDelay) => {
  const macroEvent = createMacroEventFromBrowserEvent(newEvent);
  
  if (sequence.length === 0) {
    return [{
      ...macroEvent,
      time: timestamp,
      delay: 0,
    }];
  }
  
  const lastEvent = sequence[sequence.length - 1];
  if (!lastEvent) return [];
  
  const previousEvents = sequence.slice(0, -1);
  const calculatedDelay = customDelay || (timestamp - (lastEvent.time || 1));
  
  const updatedEvents = [
    {
      ...lastEvent,
      delay: calculatedDelay,
    },
    {
      ...macroEvent,
      time: timestamp,
      delay: 0,
    },
  ];
  
  return previousEvents.length > 0 
    ? [...previousEvents, ...updatedEvents] 
    : updatedEvents;
};
