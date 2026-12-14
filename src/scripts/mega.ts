/**
 * Whether your partner is Mega Evolved, shared by the whole site.
 *
 * It lives on <html data-mega> (set before the first paint by the inline
 * script in Layout.astro, from localStorage), so static parts of the page can
 * swap Charizard for Mega Charizard X with plain CSS: `.if-mega` shows only
 * when evolved and `.if-base` only when not (see global.css).
 */
export const MEGA_KEY = 'mega-x';

export function isMega() {
  return document.documentElement.hasAttribute('data-mega');
}

/** Evolves (or reverts) everywhere, remembers it, and tells the islands. */
export function setMega(on: boolean) {
  document.documentElement.toggleAttribute('data-mega', on);
  try {
    if (on) localStorage.setItem(MEGA_KEY, '1');
    else localStorage.removeItem(MEGA_KEY);
  } catch {
    // Storage can be blocked (private mode); it just won't be remembered.
  }
  dispatchEvent(new CustomEvent('mega-change', { detail: on }));
}
