import { describe, expect, it } from "vitest";
import {
  sum,
  average,
  min,
  max,
  median,
  percentile,
  groupBySum,
  movingAverage,
  normalize,
} from "../../../utils/numericUtils";

describe("numericUtils", () => {
  describe("sum", () => {
    it("sums an array of numbers", () => {
      expect(sum([1, 2, 3, 4, 5])).toBe(15);
    });
    it("returns 0 for empty array", () => expect(sum([])).toBe(0));
    it("returns 0 for null/undefined", () => {
      expect(sum(null)).toBe(0);
      expect(sum(undefined)).toBe(0);
    });
    it("ignores non-numeric values", () =>
      expect(sum([1, "a", 2, null, 3])).toBe(6));
  });

  describe("average", () => {
    it("computes arithmetic mean", () => {
      expect(average([2, 4, 6])).toBe(4);
    });
    it("returns null for empty array", () => expect(average([])).toBeNull());
    it("returns null for null input", () => expect(average(null)).toBeNull());
  });

  describe("min", () => {
    it("returns smallest value", () => expect(min([3, 1, 4, 1, 5])).toBe(1));
    it("returns null for empty array", () => expect(min([])).toBeNull());
  });

  describe("max", () => {
    it("returns largest value", () => expect(max([3, 1, 4, 1, 5])).toBe(5));
    it("returns null for empty array", () => expect(max([])).toBeNull());
  });

  describe("median", () => {
    it("returns median for odd-length array", () => {
      expect(median([9, 1, 5])).toBe(5);
    });
    it("returns median for even-length array (average of two middles)", () => {
      expect(median([2, 4, 6, 8])).toBe(5);
    });
    it("returns null for empty array", () => expect(median([])).toBeNull());
  });

  describe("percentile", () => {
    it("returns 0th percentile (minimum)", () => {
      expect(percentile([10, 20, 30, 40, 50], 0)).toBe(10);
    });
    it("returns 100th percentile (maximum)", () => {
      expect(percentile([10, 20, 30, 40, 50], 100)).toBe(50);
    });
    it("returns 50th percentile (approximate median)", () => {
      const p50 = percentile([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 50);
      expect(typeof p50).toBe("number");
      expect(p50).toBeGreaterThan(0);
    });
    it("returns null for empty array", () =>
      expect(percentile([], 50)).toBeNull());
    it("returns null for out-of-range p", () => {
      expect(percentile([1, 2, 3], -5)).toBeNull();
      expect(percentile([1, 2, 3], 105)).toBeNull();
    });
  });

  describe("groupBySum", () => {
    it("groups and sums numeric values per group", () => {
      const data = [
        { dept: "Eng", salary: 100 },
        { dept: "Eng", salary: 120 },
        { dept: "Design", salary: 90 },
      ];
      expect(groupBySum(data, "dept", "salary")).toEqual({
        Eng: 220,
        Design: 90,
      });
    });
    it("returns empty object for null input", () => {
      expect(groupBySum(null, "k", "v")).toEqual({});
    });
  });

  describe("movingAverage", () => {
    it("computes rolling averages", () => {
      const result = movingAverage([10, 20, 30, 40], 3);
      expect(result[0]).toBe(10);
      expect(result[1]).toBe(15);
      expect(result[2]).toBe(20);
      expect(result[3]).toBe(30);
    });
    it("returns empty array for empty input", () => {
      expect(movingAverage([])).toEqual([]);
    });
  });

  describe("normalize", () => {
    it("normalizes values to 0-1 range", () => {
      const result = normalize([0, 25, 50, 75, 100]);
      expect(result[0]).toBeCloseTo(0);
      expect(result[4]).toBeCloseTo(1);
      expect(result[2]).toBeCloseTo(0.5);
    });
    it("returns zeros if all values are equal", () => {
      const result = normalize([5, 5, 5]);
      expect(result).toEqual([0, 0, 0]);
    });
    it("returns empty array for empty input", () => {
      expect(normalize([])).toEqual([]);
    });
  });
});
