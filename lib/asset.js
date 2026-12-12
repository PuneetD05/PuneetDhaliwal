// Resolve a file in /public to a URL, adding the GitHub Pages base path
// (/PuneetDhaliwal) in production builds. Full http(s) links pass through.
// next/link handles the base path on its own; this is for plain <img>, <video>
// and <a> tags pointing at /public files.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path) {
  if (!path) return "";
  if (/^https?:\/\//.test(path)) return path;
  return `${BASE}/${path.replace(/^\//, "")}`;
}
