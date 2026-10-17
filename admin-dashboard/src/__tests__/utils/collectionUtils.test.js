import { describe, expect, it } from "vitest";
import {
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
} from "../../../utils/collectionUtils";

describe("collectionUtils", () => {
  const items = [
    { id: 1, name: "Alice", dept: "Eng" },
    { id: 2, name: "Bob", dept: "Design" },
    { id: 3, name: "Carol", dept: "Eng" },
    { id: 4, name: "Dave", dept: "Design" },
  ];

  describe("groupBy", () => {
    it("groups items by key", () => {
      const result = groupBy(items, "dept");
      expect(result["Eng"]).toHaveLength(2);
      expect(result["Design"]).toHaveLength(2);
    });
    it("returns empty object for null input", () => {
      expect(groupBy(null, "k")).toEqual({});
    });
    it("puts items with undefined key into __unknown__", () => {
      const mixed = [{ name: "Alice" }, { name: "Bob", dept: "Eng" }];
      expect(groupBy(mixed, "dept")).toHaveProperty("__unknown__");
    });
  });

  describe("groupByMultiple", () => {
    it("nests items by multiple keys", () => {
      const data = [
        { type: "A", category: "X", name: "Item1" },
        { type: "A", category: "X", name: "Item2" },
        { type: "A", category: "Y", name: "Item3" },
      ];
      const result = groupByMultiple(data, ["type", "category"]);
      expect(result["A"]["X"]).toHaveLength(2);
      expect(result["A"]["Y"]).toHaveLength(1);
    });
    it("returns empty object for invalid input", () => {
      expect(groupByMultiple(null, [])).toEqual({});
    });
  });

  describe("sortBy", () => {
    it("sorts by single key ascending", () => {
      const result = sortBy(items, "name", "asc");
      expect(result[0].name).toBe("Alice");
      expect(result[3].name).toBe("Dave");
    });
    it("sorts by single key descending", () => {
      const result = sortBy(items, "name", "desc");
      expect(result[0].name).toBe("Dave");
    });
    it("sorts by multiple keys", () => {
      const data = [
        { dept: "Eng", age: 25 },
        { dept: "Eng", age: 30 },
        { dept: "Design", age: 25 },
      ];
      const result = sortBy(data, ["dept", "age"], ["asc", "asc"]);
      expect(result[0].dept).toBe("Design");
    });
    it("returns empty array for null input", () => {
      expect(sortBy(null, "k")).toEqual([]);
    });
    it("does not mutate original", () => {
      const copy = [...items];
      sortBy(items, "name");
      expect(items).toEqual(copy);
    });
  });

  describe("dedupe", () => {
    it("deduplicates by key", () => {
      const data = [
        { id: 1, name: "Alice" },
        { id: 2, name: "Bob" },
        { id: 1, name: "Alice2" },
      ];
      const result = dedupe(data, "id");
      expect(result).toHaveLength(2);
      expect(result[0].name).toBe("Alice");
    });
    it("deduplicates primitives by JSON string", () => {
      expect(dedupe([1, 2, 2, 3, 1])).toEqual([1, 2, 3]);
    });
    it("returns empty array for null input", () => {
      expect(dedupe(null)).toEqual([]);
    });
  });

  describe("intersection", () => {
    it("returns elements present in all arrays", () => {
      expect(intersection([1, 2, 3], [2, 3, 4])).toEqual([2, 3]);
    });
    it("returns empty array for no overlap", () => {
      expect(intersection([1, 2], [3, 4])).toEqual([]);
    });
    it("returns empty array when no arrays provided", () => {
      expect(intersection()).toEqual([]);
    });
  });

  describe("difference", () => {
    it("returns elements in a not in b", () => {
      expect(difference([1, 2, 3, 4], [2, 4])).toEqual([1, 3]);
    });
    it("returns all of a when b is empty", () => {
      expect(difference([1, 2], [])).toEqual([1, 2]);
    });
    it("returns empty array for null input", () => {
      expect(difference(null, [])).toEqual([]);
    });
  });

  describe("flatten", () => {
    it("flattens nested array to depth 1", () => {
      expect(flatten([1, [2, 3], [4, [5]]])).toEqual([1, 2, 3, 4, [5]]);
    });
    it("flattens to depth 2 when specified", () => {
      expect(flatten([1, [2, [3, [4]]]], 2)).toEqual([1, 2, 3, [4]]);
    });
    it("returns empty array for null input", () => {
      expect(flatten(null)).toEqual([]);
    });
  });

  describe("chunk", () => {
    it("splits array into chunks of specified size", () => {
      const result = chunk([1, 2, 3, 4, 5], 2);
      expect(result).toEqual([[1, 2], [3, 4], [5]]);
    });
    it("last chunk may be smaller", () => {
      const result = chunk([1, 2, 3, 4, 5], 3);
      expect(result).toEqual([
        [1, 2, 3],
        [4, 5],
      ]);
    });
    it("returns empty array for null input", () => {
      expect(chunk(null)).toEqual([]);
    });
  });

  describe("keyBy", () => {
    it("creates object keyed by property", () => {
      const result = keyBy(items, "id");
      expect(result[1].name).toBe("Alice");
      expect(result[2].name).toBe("Bob");
    });
    it("returns empty object for null input", () => {
      expect(keyBy(null, "id")).toEqual({});
    });
  });

  describe("pluck", () => {
    it("extracts values for a key into array", () => {
      expect(pluck(items, "name")).toEqual(["Alice", "Bob", "Carol", "Dave"]);
    });
    it("filters out undefined values", () => {
      const mixed = [{ a: 1 }, { a: 2 }, {}];
      expect(pluck(mixed, "a")).toEqual([1, 2]);
    });
    it("returns empty array for null input", () => {
      expect(pluck(null, "k")).toEqual([]);
    });
  });
});
