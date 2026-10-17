import { describe, expect, it } from "vitest";
import {
  slugify,
  maskString,
  maskEmail,
  stripHtml,
  truncate,
  capitalize,
  escapeHtml,
  unescapeHtml,
} from "../../../utils/stringUtils";

describe("stringUtils", () => {
  describe("slugify", () => {
    it("converts to lowercase URL-safe slug", () => {
      expect(slugify("Hello World")).toBe("hello-world");
    });
    it("replaces spaces and special chars with hyphens", () => {
      expect(slugify("Hello! @World# 2023")).toBe("hello-world-2023");
    });
    it("trims leading/trailing hyphens", () => {
      expect(slugify("  Hello  ")).toBe("hello");
    });
    it("returns empty string for null/undefined", () => {
      expect(slugify(null)).toBe("");
      expect(slugify(undefined)).toBe("");
    });
  });

  describe("maskString", () => {
    it("masks middle characters with asterisks", () => {
      const result = maskString("abcdefghij", 2, 2);
      expect(result.startsWith("ab")).toBe(true);
      expect(result.endsWith("ij")).toBe(true);
      expect(result.length).toBeLessThan("abcdefghij".length);
    });
    it("shows full string when too short to mask", () => {
      expect(maskString("abc", 4, 4)).toBe("abc");
    });
    it("uses default visible counts of 4/4", () => {
      const result = maskString("1234567890abc", 4, 4);
      expect(result.startsWith("1234")).toBe(true);
      expect(result.endsWith("abc")).toBe(true);
    });
    it("handles null gracefully", () => {
      expect(maskString(null)).toBe("");
    });
  });

  describe("maskEmail", () => {
    it("masks local part of email", () => {
      const result = maskEmail("tmdeveloper@example.com");
      expect(result).toBe("t*******@example.com");
      expect(result).toContain("@example.com");
    });
    it("returns input for invalid email (no @)", () => {
      expect(maskEmail("notanemail")).toBe("notanemail");
    });
    it("handles null gracefully", () => {
      expect(maskEmail(null)).toBe("");
    });
  });

  describe("stripHtml", () => {
    it("removes HTML tags", () => {
      expect(stripHtml("<p>Hello <strong>World</strong></p>")).toBe(
        "Hello World"
      );
    });
    it("handles null gracefully", () => {
      expect(stripHtml(null)).toBe("");
    });
  });

  describe("truncate", () => {
    it("truncates long strings with suffix", () => {
      expect(truncate("Hello World", 8)).toBe("Hello...");
    });
    it("returns original string if shorter than maxLength", () => {
      expect(truncate("Hi", 10)).toBe("Hi");
    });
    it("uses custom suffix", () => {
      expect(truncate("Hello World", 8, " >>")).toBe("Hello >>");
    });
    it("handles null gracefully", () => {
      expect(truncate(null, 10)).toBe("");
    });
  });

  describe("capitalize", () => {
    it("capitalizes first letter of each word", () => {
      expect(capitalize("hello world")).toBe("Hello World");
    });
    it("handles null gracefully", () => {
      expect(capitalize(null)).toBe("");
    });
  });

  describe("escapeHtml", () => {
    it("escapes all HTML special characters", () => {
      const result = escapeHtml('<a href="x">Tom & Jerry\'s</a>');
      expect(result).toContain("&lt;");
      expect(result).toContain("&gt;");
      expect(result).toContain("&amp;");
      expect(result).toContain("&quot;");
      expect(result).toContain("&#39;");
    });
  });

  describe("unescapeHtml", () => {
    it("reverses HTML entity escaping", () => {
      const result = unescapeHtml(
        "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;"
      );
      expect(result).toBe('<script>alert("xss")</script>');
    });
  });
});
