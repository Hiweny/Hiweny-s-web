// Lightweight page-view counter backed by the public Abacus counting API.
// GitHub Pages is static, so counting has to live somewhere external.
// Namespace = the site's own GitHub Pages domain; one key per page.
//
// Any failure (offline, blocked, rate limited) resolves to `null` so the UI
// can simply hide the number instead of showing a broken counter.

const API_BASE = 'https://abacus.jasoncameron.dev';
const NAMESPACE = 'hiweny.github.io';

// One hit per key per full page load. This also keeps React StrictMode's
// double-invoked effects in development (and remounts while navigating in the
// SPA) from counting the same visit twice.
const inFlight = new Map<string, Promise<number | null>>();

const hit = async (key: string): Promise<number | null> => {
  try {
    const res = await fetch(
      `${API_BASE}/hit/${encodeURIComponent(NAMESPACE)}/${encodeURIComponent(key)}`,
      { mode: 'cors', cache: 'no-store' }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { value?: unknown };
    return typeof data.value === 'number' ? data.value : null;
  } catch {
    return null;
  }
};

/** Increment `key` once for this page load and return the new total. */
export const countVisit = (key: string): Promise<number | null> => {
  let pending = inFlight.get(key);
  if (!pending) {
    pending = hit(key);
    inFlight.set(key, pending);
  }
  return pending;
};