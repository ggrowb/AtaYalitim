/**
 * Helper utilities to safely prefix all internal routes and public assets
 * with Astro's configured `import.meta.env.BASE_URL` (e.g. `/AtaYalitim/`).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  if (!path || path === '/') {
    return normalizedBase;
  }
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) {
    return path;
  }
  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}

export function absoluteUrl(path: string, site?: URL): string {
  const origin = site ? site.origin : 'https://ggrowb.github.io';
  return new URL(withBase(path), origin).toString();
}
