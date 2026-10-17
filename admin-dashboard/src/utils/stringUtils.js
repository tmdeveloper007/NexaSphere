/**
 * Shared String Utilities
 *
 * Pure helper functions for common string operations: slug generation,
 * sensitive data masking, HTML stripping/escaping, truncation, and
 * capitalization.
 */

/** Convert a string to a URL-safe slug. */
export function slugify(text) {
  if (text == null) return "";
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Mask the middle of a string with asterisks, showing first `visibleStart`
 * and last `visibleEnd` characters.
 */
export function maskString(text, visibleStart = 4, visibleEnd = 4) {
  if (text == null) return "";
  const str = String(text);
  if (str.length <= visibleStart + visibleEnd) return str;
  const start = str.slice(0, visibleStart);
  const end = str.slice(-visibleEnd);
  const masked = "*".repeat(
    Math.min(str.length - visibleStart - visibleEnd, 12)
  );
  return start + masked + end;
}

/** Mask an email address, preserving domain. e.g. t***@example.com */
export function maskEmail(email) {
  if (email == null) return "";
  const str = String(email).trim();
  const atIdx = str.indexOf("@");
  if (atIdx <= 0) return str;
  const local = str.slice(0, atIdx);
  const domain = str.slice(atIdx);
  const masked = local[0] + "*".repeat(Math.max(local.length - 1, 1));
  return masked + domain;
}

/** Remove HTML tags from a string. */
export function stripHtml(html) {
  if (html == null) return "";
  return String(html).replace(/<[^>]*>/g, "");
}

/**
 * Truncate a string to maxLength characters. Appends suffix if truncated.
 * @param {string} text - Input string.
 * @param {number} maxLength - Maximum length before truncation.
 * @param {string} [suffix='...'] - Suffix to append when truncated.
 */
export function truncate(text, maxLength = 100, suffix = "...") {
  if (text == null) return "";
  const str = String(text);
  if (str.length <= maxLength) return str;
  return str.slice(0, Math.max(0, maxLength - suffix.length)) + suffix;
}

/** Capitalize the first letter of each word (title case). */
export function capitalize(text) {
  if (text == null) return "";
  return String(text).replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Escape HTML special characters. */
export function escapeHtml(text) {
  if (text == null) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Reverse HTML entity escaping. */
export function unescapeHtml(text) {
  if (text == null) return "";
  return String(text)
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

export default {
  slugify,
  maskString,
  maskEmail,
  stripHtml,
  truncate,
  capitalize,
  escapeHtml,
  unescapeHtml,
};
