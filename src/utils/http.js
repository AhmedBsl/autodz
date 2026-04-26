/**
 * Thin fetch wrapper for talking to our own proxy server.
 * The proxy hides the external API + API key from the browser.
 */

const BASE_URL = import.meta.env?.VITE_API_BASE || "http://localhost:5000";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });

  // /download returns a binary file, not JSON — let the caller handle it
  if (options.raw) return res;

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* empty body is fine */
  }

  if (!res.ok) {
    const message = data?.message || `Erreur ${res.status}`;
    throw new Error(message);
  }

  return data;
}

export const http = {
  get: (path, options) => request(path, { method: "GET", ...options }),
  post: (path, body, options) =>
    request(path, { method: "POST", body: JSON.stringify(body), ...options }),
  raw: (path) => request(path, { raw: true }),
};

/**
 * Trigger a browser file download from a URL on our server.
 * Used for /api/report/download/:id which returns a PDF attachment.
 */
export async function downloadFile(path, filename) {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) throw new Error("Téléchargement échoué");

  const blob = await res.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename || "rapport.pdf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
}