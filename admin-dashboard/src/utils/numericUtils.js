/**
 * Numeric Aggregation Utilities
 *
 * Pure helper functions for common numeric computations: sum, average,
 * min/max, median, percentile, grouped aggregation, moving average, and
 * normalization.
 */

/** Return the sum of a numeric array. Returns 0 for empty/invalid input. */
export function sum(values) {
  if (!Array.isArray(values) || values.length === 0) return 0;
  return values.reduce((acc, v) => acc + (Number(v) || 0), 0);
}

/** Return the arithmetic mean of a numeric array. Returns null for empty/invalid input. */
export function average(values) {
  if (!Array.isArray(values) || values.length === 0) return null;
  const nums = values.map((v) => Number(v) || 0);
  return sum(nums) / nums.length;
}

/** Return the minimum value in a numeric array. Returns null for empty/invalid input. */
export function min(values) {
  if (!Array.isArray(values) || values.length === 0) return null;
  return Math.min(...values.map((v) => Number(v) || 0));
}

/** Return the maximum value in a numeric array. Returns null for empty/invalid input. */
export function max(values) {
  if (!Array.isArray(values) || values.length === 0) return null;
  return Math.max(...values.map((v) => Number(v) || 0));
}

/** Return the median of a numeric array. Returns null for empty/invalid input. */
export function median(values) {
  if (!Array.isArray(values) || values.length === 0) return null;
  const nums = [...values].map((v) => Number(v) || 0).sort((a, b) => a - b);
  const mid = Math.floor(nums.length / 2);
  return nums.length % 2 !== 0 ? nums[mid] : (nums[mid - 1] + nums[mid]) / 2;
}

/**
 * Return the p-th percentile (0-100) of a numeric array using linear interpolation.
 * Returns null for empty/invalid input or out-of-range p.
 */
export function percentile(values, p) {
  if (!Array.isArray(values) || values.length === 0) return null;
  if (typeof p !== "number" || p < 0 || p > 100) return null;
  const nums = [...values].map((v) => Number(v) || 0).sort((a, b) => a - b);
  const idx = (p / 100) * (nums.length - 1);
  const lower = Math.floor(idx);
  const upper = Math.ceil(idx);
  if (lower === upper) return nums[lower];
  return nums[lower] + (idx - lower) * (nums[upper] - nums[lower]);
}

/**
 * Group an array of objects by a key and sum a numeric value key within each group.
 * @param {Array} data - Array of objects.
 * @param {string} groupKey - Object key to group by.
 * @param {string} valueKey - Numeric object key to sum.
 * @returns {Object} Object mapping group value to summed total.
 */
export function groupBySum(data, groupKey, valueKey) {
  if (!Array.isArray(data) || !groupKey || !valueKey) return {};
  return data.reduce((acc, item) => {
    const group = item[groupKey] ?? "__unknown__";
    const value = Number(item[valueKey]) || 0;
    acc[group] = (acc[group] || 0) + value;
    return acc;
  }, {});
}

/**
 * Return an array of rolling averages with the given window size.
 * @param {number[]} values - Numeric array.
 * @param {number} windowSize - Window size (must be >= 1).
 * @returns {number[]} Rolling averages array.
 */
export function movingAverage(values, windowSize = 3) {
  if (!Array.isArray(values) || values.length === 0) return [];
  const ws = Math.max(1, Math.floor(Number(windowSize) || 1));
  return values.map((_, i) => {
    const slice = values.slice(Math.max(0, i - ws + 1), i + 1);
    return average(slice);
  });
}

/**
 * Normalize an array of numbers to the 0-1 range.
 * Returns array of zeros if min === max (no range).
 * @param {number[]} values - Numeric array.
 * @returns {number[]} Normalized array.
 */
export function normalize(values) {
  if (!Array.isArray(values) || values.length === 0) return [];
  const nums = values.map((v) => Number(v) || 0);
  const minVal = min(nums);
  const maxVal = max(nums);
  if (maxVal === minVal) return nums.map(() => 0);
  return nums.map((v) => (v - minVal) / (maxVal - minVal));
}

export default {
  sum,
  average,
  min,
  max,
  median,
  percentile,
  groupBySum,
  movingAverage,
  normalize,
};
