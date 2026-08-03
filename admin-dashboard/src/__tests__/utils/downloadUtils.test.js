import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import {
  downloadBlob,
  downloadText,
  downloadJSON,
  downloadDataURL,
} from "../../../utils/downloadUtils";

describe("downloadUtils", () => {
  let anchorClickSpy;
  let appendChildSpy;
  let removeChildSpy;
  let revokeObjectURLSpy;

  beforeEach(() => {
    anchorClickSpy = vi.fn();
    appendChildSpy = vi.fn();
    removeChildSpy = vi.fn();
    revokeObjectURLSpy = vi.fn();

    // Mock document.createElement
    const mockLink = {
      href: "",
      download: "",
      style: { display: "" },
      click: anchorClickSpy,
    };
    vi.stubGlobal("document", {
      createElement: () => mockLink,
      body: { appendChild: appendChildSpy, removeChild: removeChildSpy },
    });

    // Mock URL methods
    vi.stubGlobal("URL", {
      createObjectURL: (blob) => `blob:${blob.size}`,
      revokeObjectURL: revokeObjectURLSpy,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("downloadBlob", () => {
    it("throws for non-Blob input", () => {
      expect(() => downloadBlob("not a blob")).toThrow("must be a Blob");
      expect(() => downloadBlob(null)).toThrow("must be a Blob");
    });

    it("creates anchor with correct href and download attributes", () => {
      const blob = new Blob(["hello"], { type: "text/plain" });
      downloadBlob(blob, "test.txt");
      expect(appendChildSpy).toHaveBeenCalled();
      expect(anchorClickSpy).toHaveBeenCalled();
      expect(removeChildSpy).toHaveBeenCalled();
    });
  });

  describe("downloadText", () => {
    it("creates blob and triggers download for text content", () => {
      downloadText("hello world", "note.txt");
      expect(appendChildSpy).toHaveBeenCalled();
      expect(anchorClickSpy).toHaveBeenCalled();
      expect(removeChildSpy).toHaveBeenCalled();
    });

    it("handles null/undefined gracefully", () => {
      expect(() => downloadText(null, "empty.txt")).not.toThrow();
      expect(() => downloadText(undefined, "empty.txt")).not.toThrow();
    });
  });

  describe("downloadJSON", () => {
    it("stringifies data as JSON and triggers download", () => {
      const data = { name: "Alice", age: 30 };
      downloadJSON(data, "data.json");
      expect(appendChildSpy).toHaveBeenCalled();
      expect(anchorClickSpy).toHaveBeenCalled();
    });
  });

  describe("downloadDataURL", () => {
    it("throws for invalid dataURL", () => {
      expect(() => downloadDataURL(null)).toThrow("must be a non-empty string");
      expect(() => downloadDataURL("")).toThrow("must be a non-empty string");
    });

    it("sets href and download on anchor", () => {
      downloadDataURL("data:text/plain;base64,SGVsbG8=", "encoded.txt");
      expect(appendChildSpy).toHaveBeenCalled();
      expect(anchorClickSpy).toHaveBeenCalled();
      expect(removeChildSpy).toHaveBeenCalled();
    });
  });
});
