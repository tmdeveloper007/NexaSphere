import { describe, expect, it } from "vitest";
import {
  sortData,
  filterData,
  paginateData,
  applyTableState,
} from "../../../utils/tablePagination";

const rows = [
  { id: 1, name: "Alice", age: 30, dept: "Engineering" },
  { id: 2, name: "Bob", age: 25, dept: "Design" },
  { id: 3, name: "Carol", age: 35, dept: "Engineering" },
  { id: 4, name: "Dave", age: 28, dept: "Design" },
  { id: 5, name: "Eve", age: 32, dept: "Marketing" },
];

describe("sortData", () => {
  it("sorts by numeric key ascending", () => {
    const result = sortData(rows, "age", "asc");
    expect(result[0].name).toBe("Bob");
    expect(result[4].name).toBe("Carol");
  });

  it("sorts by numeric key descending", () => {
    const result = sortData(rows, "age", "desc");
    expect(result[0].name).toBe("Carol");
    expect(result[4].name).toBe("Bob");
  });

  it("sorts by string key ascending", () => {
    const result = sortData(rows, "name", "asc");
    expect(result[0].name).toBe("Alice");
    expect(result[4].name).toBe("Eve");
  });

  it("returns empty array for null/undefined input", () => {
    expect(sortData(null, "age")).toEqual([]);
    expect(sortData(undefined, "age")).toEqual([]);
  });

  it("does not mutate the original array", () => {
    const copy = [...rows];
    sortData(rows, "age", "asc");
    expect(rows).toEqual(copy);
  });
});

describe("filterData", () => {
  it("filters by search term across specified columns (case-insensitive)", () => {
    const result = filterData(rows, "Alice", ["name"]);
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Alice");
  });

  it("returns all rows when search term is empty", () => {
    expect(filterData(rows, "", ["name"])).toHaveLength(5);
    expect(filterData(rows, null, ["name"])).toHaveLength(5);
  });

  it("returns all rows when columns are not specified", () => {
    expect(filterData(rows, "Design", [])).toHaveLength(5);
  });

  it("filters across multiple columns", () => {
    const result = filterData(rows, "Eng", ["dept", "name"]);
    expect(result).toHaveLength(2);
    expect(result.every((r) => r.dept === "Engineering")).toBe(true);
  });

  it("returns empty array for null input", () => {
    expect(filterData(null, "term", ["name"])).toEqual([]);
  });
});

describe("paginateData", () => {
  it("returns first page of 2 items", () => {
    const result = paginateData(rows, 1, 2);
    expect(result.items).toHaveLength(2);
    expect(result.totalPages).toBe(3);
    expect(result.hasNext).toBe(true);
    expect(result.hasPrev).toBe(false);
    expect(result.page).toBe(1);
  });

  it("returns second page correctly", () => {
    const result = paginateData(rows, 2, 2);
    expect(result.items).toHaveLength(2);
    expect(result.items[0].name).toBe("Carol");
    expect(result.hasNext).toBe(true);
    expect(result.hasPrev).toBe(true);
  });

  it("returns last page with fewer items", () => {
    const result = paginateData(rows, 3, 2);
    expect(result.items).toHaveLength(1);
    expect(result.hasNext).toBe(false);
    expect(result.hasPrev).toBe(true);
  });

  it("clamps page out of range", () => {
    const result = paginateData(rows, 99, 2);
    expect(result.page).toBe(3);
    expect(result.hasNext).toBe(false);
  });

  it("returns correct shape for empty input", () => {
    const result = paginateData(null);
    expect(result.items).toEqual([]);
    expect(result.totalPages).toBe(0);
  });
});

describe("applyTableState", () => {
  it("applies sort then filter then pagination", () => {
    const result = applyTableState(rows, {
      sortKey: "age",
      sortDir: "asc",
      search: "Eng",
      columns: ["dept"],
      page: 1,
      pageSize: 10,
    });
    expect(result.items).toHaveLength(2);
    expect(result.items[0].name).toBe("Alice"); // age 30 < 35
    expect(result.items[1].name).toBe("Carol");
    expect(result.totalPages).toBe(1);
  });

  it("returns empty items for null input", () => {
    const result = applyTableState(null);
    expect(result.items).toEqual([]);
  });
});
