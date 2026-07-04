// Math utilities for VIARO® Immersive

/**
 * Linear interpolation between two numbers
 */
export function lerp(start, end, amt) {
  return (1 - amt) * start + amt * end;
}

/**
 * Clamp a number between min and max
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Map a value from one range to another
 */
export function mapRange(value, inMin, inMax, outMin, outMax) {
  return outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin);
}

/**
 * Perform a spherical linear interpolation or simple vector interpolation
 */
export function lerpArray(arrA, arrB, t) {
  return arrA.map((val, idx) => lerp(val, arrB[idx], t));
}
