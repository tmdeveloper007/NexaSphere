/**
 * Table Sort, Filter, and Pagination Utilities
 *
 * Reusable client-side table data manipulation helpers for the admin dashboard.
 */

/**
 * Sort an array of objects by a given key.
 * @param {Array} data - Array of objects to sort.
 * @param {string} key - Object key to sort by.
 * @param {'asc'|'desc'} direction - Sort direction.
 * @returns {Array} New sorted array (does not mutate original).
 */
export function sortData(data, key, direction = "asc") {
  if (!Array.isArray(data) || !key) return [];

  const sorted = [...data].sort((a, b) => {
    const aVal = a[key];
    const bVal = b[key];

    if (aVal == null && bVal == null) return 0;
    if (aVal == null) return 1;
    if (bVal == null) return -1;

    if (typeof aVal === "number" && typeof bVal === "number") {
      return aVal - bVal;
    }

    const aStr = String(aVal).toLowerCase();
    const bStr = String(bVal).toLowerCase();
    return aStr.localeCompare(bStr);
  });

  return direction === "desc" ? sorted.reverse() : sorted;
}

/**
 * Filter an array of objects by a search term across specified columns.
 * @param {Array} data - Array of objects to filter.
 * @param {string} searchTerm - Term to search for (case-insensitive).
 * @param {string[]} columns - Object keys to search across.
 * @returns {Array} Filtered array.
 */
export function filterData(data, searchTerm, columns = []) {
  if (!Array.isArray(data)) return [];
  if (!searchTerm || typeof searchTerm !== "string") return [...data];

  const term = searchTerm.toLowerCase().trim();
  if (!term) return [...data];

  return data.filter((row) => {
    return columns.some((col) => {
      const val = row[col];
      if (val == null) return false;
      return String(val).toLowerCase().includes(term);
    });
  });
}

/**
 * Paginate an array of data.
 * @param {Array} data - Array to paginate.
 * @param {number} page - Current page (1-indexed).
 * @param {number} pageSize - Number of items per page.
 * @returns {{ items: Array, totalPages: number, hasNext: boolean, hasPrev: boolean, page: number }}
 */
export function paginateData(data, page = 1, pageSize = 10) {
  if (!Array.isArray(data)) {
    return {
      items: [],
      totalPages: 0,
      hasNext: false,
      hasPrev: false,
      page: 1,
    };
  }

  const safePage = Math.max(1, Number(page) || 1);
  const safePageSize = Math.max(1, Number(pageSize) || 10);
  const totalPages = Math.max(1, Math.ceil(data.length / safePageSize));
  const clampedPage = Math.min(safePage, totalPages);

  const start = (clampedPage - 1) * safePageSize;
  const items = data.slice(start, start + safePageSize);

  return {
    items,
    totalPages,
    hasNext: clampedPage < totalPages,
    hasPrev: clampedPage > 1,
    page: clampedPage,
  };
}

/**
 * Compose sort, filter, and pagination into a single table state application.
 * @param {Array} data - Raw data array.
 * @param {{ sortKey?: string, sortDir?: 'asc'|'desc', search?: string, columns?: string[], page?: number, pageSize?: number }} state - Table state.
 * @returns {{ items: Array, totalPages: number, hasNext: boolean, hasPrev: boolean, page: number }}
 */
export function applyTableState(data, state = {}) {
  if (!Array.isArray(data)) {
    return {
      items: [],
      totalPages: 0,
      hasNext: false,
      hasPrev: false,
      page: 1,
    };
  }

  const {
    sortKey,
    sortDir = "asc",
    search,
    columns = [],
    page = 1,
    pageSize = 10,
  } = state;

  let result = data;

  if (search && columns.length > 0) {
    result = filterData(result, search, columns);
  }

  if (sortKey) {
    result = sortData(result, sortKey, sortDir);
  }

  return paginateData(result, page, pageSize);
}

export default {
  sortData,
  filterData,
  paginateData,
  applyTableState,
};
