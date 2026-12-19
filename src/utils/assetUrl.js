/**
 * Prefixes root-relative local asset/page paths with Vite's configured BASE_URL.
 * Ensures assets work under both Netlify (`/`) and GitHub Pages (`/pace-computers-website/`)
 * without altering Decap CMS JSON paths (`/images/uploads/...`).
 */
export function withBaseUrl(path) {
  if (!path || /^(https?:|data:|mailto:|tel:|#)/i.test(path)) {
    return path;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;

  return `${normalizedBase}${normalizedPath}`;
}
