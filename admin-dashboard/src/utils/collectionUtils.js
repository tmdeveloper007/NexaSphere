/**
 * Shared Collection Utilities
 *
 * Pure helper functions for common array/object manipulation:
 * grouping, sorting, deduplication, set operations, flattening, chunking.
 */

/**
 * Group an array of objects by a single key.
 * @param {Array} array - Array of objects.
 * @param {string} key - Object key to group by.
 * @returns {Object} Object mapping key value to array of matching items.
 */
export function groupBy(array, key) {
  if (!Array.isArray(array) || !key) return {};
  return array.reduce((acc, item) => {
    const groupKey = item[key] ?? "__unknown__";
    if (!acc[groupKey]) acc[groupKey] = [];
    acc[groupKey].push(item);
    return acc;
  }, {});
}

/**
 * Group an array by multiple nested keys.
 * @param {Array} array - Array of objects.
 * @param {string[]} keys - Ordered array of keys to nest by.
 * @returns {Object} Nested object.
 */
export function groupByMultiple(array, keys) {
  if (!Array.isArray(array) || !Array.isArray(keys) || keys.length === 0)
    return {};
  return array.reduce((acc, item) => {
    let node = acc;
    for (let i = 0; i < keys.length - 1; i++) {
      const k = item[keys[i]] ?? "__unknown__";
      if (!node[k]) node[k] = {};
      node = node[k];
    }
    const lastKey = item[keys[keys.length - 1]] ?? "__unknown__";
    if (!node[lastKey]) node[lastKey] = [];
    node[lastKey].push(item);
    return acc;
  }, {});
}

/**
 * Sort an array by one or more keys with per-key direction.
 * @param {Array} array - Array to sort.
 * @param {string|string[]} keys - Key or array of keys.
 * @param {'asc'|'desc'|('asc'|'desc')[]} [directions='asc'] - Direction per key.
 * @returns {Array} New sorted array.
 */
export function sortBy(array, keys, directions = "asc") {
  if (!Array.isArray(array)) return [];
  const keyList = Array.isArray(keys) ? keys : [keys];
  const dirList = Array.isArray(directions) ? directions : [directions];
  return [...array].sort((a, b) => {
    for (let i = 0; i < keyList.length; i++) {
      const key = keyList[i];
      const dir = dirList[i] ?? "asc";
      const aVal = a[key];
      const bVal = b[key];
      if (aVal == null && bVal == null) continue;
      if (aVal == null) return 1;
      if (bVal == null) return -1;
      const cmp =
        typeof aVal === "number" && typeof bVal === "number"
          ? aVal - bVal
          : String(aVal).localeCompare(String(bVal));
      if (cmp !== 0) return dir === "desc" ? -cmp : cmp;
    }
    return 0;
  });
}

/**
 * Remove duplicate objects by a key, or deduplicate primitives.
 * @param {Array} array - Array to deduplicate.
 * @param {string} [key] - Object key to check uniqueness. If omitted, uses JSON string comparison.
 * @returns {Array} Deduplicated array preserving original order.
 */
export function dedupe(array, key) {
  if (!Array.isArray(array)) return [];
  if (!key) {
    return [...new Set(array.map((v) => JSON.stringify(v)))].map((v) =>
      JSON.parse(v)
    );
  }
  const seen = new Set();
  return array.filter((item) => {
    const k = item[key];
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/** Return elements that appear in ALL provided arrays. */
export function intersection(...arrays) {
  if (arrays.length === 0) return [];
  return arrays[0].filter((v) => arrays.every((arr) => arr.includes(v)));
}

/** Return elements in array `a` that are NOT in array `b`. */
export function difference(a, b = []) {
  const bSet = new Set(b);
  return (Array.isArray(a) ? a : []).filter((v) => !bSet.has(v));
}

/**
 * Flatten a nested array to the specified depth.
 * @param {Array} array - Nested array.
 * @param {number} [depth=1] - Depth to flatten.
 * @returns {Array} Flattened array.
 */
export function flatten(array, depth = 1) {
  if (!Array.isArray(array)) return [];
  return array.flat(depth);
}

/** Split an array into chunks of given size. Last chunk may be smaller. */
export function chunk(array, size = 1) {
  if (!Array.isArray(array)) return [];
  const s = Math.max(1, Math.floor(Number(size) || 1));
  const result = [];
  for (let i = 0; i < array.length; i += s) {
    result.push(array.slice(i, i + s));
  }
  return result;
}

/** Create an object keyed by the given property of each array item. */
export function keyBy(array, key) {
  if (!Array.isArray(array) || !key) return {};
  return array.reduce((acc, item) => {
    acc[item[key]] = item;
    return acc;
  }, {});
}

/** Extract an array of values for a given key from an array of objects. */
export function pluck(array, key) {
  if (!Array.isArray(array) || !key) return [];
  return array.map((item) => item[key]).filter((v) => v !== undefined);
}

export default {
  groupBy,
  groupByMultiple,
  sortBy,
  dedupe,
  intersection,
  difference,
  flatten,
  chunk,
  keyBy,
  pluck,
};
