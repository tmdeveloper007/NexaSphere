/**
 * Browser Download Utilities
 *
 * Framework-agnostic helpers for triggering file downloads in the browser.
 */

/**
 * Download a Blob as a file.
 * @param {Blob} blob - The blob data.
 * @param {string} filename - Target filename.
 */
export function downloadBlob(blob, filename = "download") {
  if (!blob || !(blob instanceof Blob)) {
    throw new Error("downloadBlob: first argument must be a Blob");
  }
  const url = URL.createObjectURL(blob);
  _triggerDownload(url, filename);
  // Revoke after a short delay so the browser finishes the download
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/**
 * Download a plain text string as a file.
 * @param {string} content - Text content.
 * @param {string} filename - Target filename.
 * @param {string} [mimeType='text/plain'] - MIME type.
 */
export function downloadText(
  content,
  filename = "download.txt",
  mimeType = "text/plain"
) {
  if (content == null) content = "";
  const blob = new Blob([String(content)], { type: mimeType });
  downloadBlob(blob, filename);
}

/**
 * Download a JSON-serializable value as a .json file.
 * @param {*} data - Any JSON-serializable value.
 * @param {string} [filename='export.json'] - Target filename.
 */
export function downloadJSON(data, filename = "export.json") {
  const json = JSON.stringify(data, null, 2);
  downloadText(json, filename, "application/json");
}

/**
 * Trigger a download from a data URL (base64).
 * @param {string} dataURL - Data URL string (e.g. data:image/png;base64,...)
 * @param {string} filename - Target filename.
 */
export function downloadDataURL(dataURL, filename = "download") {
  if (!dataURL || typeof dataURL !== "string") {
    throw new Error("downloadDataURL: dataURL must be a non-empty string");
  }
  _triggerDownload(dataURL, filename);
}

/**
 * Internal: create an anchor, set href + download, click, and clean up.
 * @param {string} href - URL or data URL.
 * @param {string} filename - Filename for download attribute.
 * @private
 */
function _triggerDownload(href, filename) {
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default {
  downloadBlob,
  downloadText,
  downloadJSON,
  downloadDataURL,
};
