/**
 * Utility Functions
 * Helper functions for data conversion and manipulation
 */

/**
 * Converts two bytes (little-endian) to a 16-bit integer
 * @param {Array} bytes - [lowByte, highByte]
 * @returns {number} 16-bit integer
 */
export const bytesToUint16 = (bytes) => {
  const [low, high] = bytes;
  return (high << 8) | low;
};

/**
 * Converts a 16-bit integer to two bytes (little-endian)
 * @param {number} value - 16-bit integer
 * @returns {Array} [lowByte, highByte]
 */
export const uint16ToBytes = (value) => [value & 0xFF, value >> 8];

/**
 * Pads a hex string with leading zeros
 * @param {number} num - Number to convert
 * @param {number} width - Desired string length
 * @returns {string} Padded hex string
 */
export const toHexString = (num, width = 4) => {
  return num.toString(16).padStart(width, '0');
};

/**
 * Converts RGB components to hex color string
 * @param {number} r - Red component (0-255)
 * @param {number} g - Green component (0-255)
 * @param {number} b - Blue component (0-255)
 * @returns {string} Hex color string (e.g., "#FF0000")
 */
export const rgbToHex = (r, g, b) => {
  return '#' + 
    r.toString(16).padStart(2, '0') + 
    g.toString(16).padStart(2, '0') + 
    b.toString(16).padStart(2, '0');
};

/**
 * Parses a hex color string to RGB components
 * @param {string} hex - Hex color string (e.g., "#FF0000")
 * @returns {Object} {r, g, b} components (0-255)
 */
export const hexToRgb = (hex) => {
  const value = parseInt(hex.replace(/^#/, ''), 16);
  return {
    r: (value >> 16) & 0xFF,
    g: (value >> 8) & 0xFF,
    b: value & 0xFF,
  };
};

/**
 * Creates a buffer filled with a specific value
 * @param {number} size - Buffer size
 * @param {number} fillValue - Value to fill with (default: 0)
 * @returns {Array} Filled array
 */
export const createFilledBuffer = (size, fillValue = 0) => {
  return Array(size).fill(fillValue);
};

/**
 * Chunks an array into smaller arrays of specified size
 * @param {Array} array - Source array
 * @param {number} chunkSize - Size of each chunk
 * @returns {Array} Array of chunks
 */
export const chunkArray = (array, chunkSize) => {
  const chunks = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    chunks.push(array.slice(i, i + chunkSize));
  }
  return chunks;
};

/**
 * Delays execution for specified milliseconds
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise} Resolves after delay
 */
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
