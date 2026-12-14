export type RevealFrom = '' | 'left' | 'right' | 'pop';

/**
 * Props for an element that animates in when scrolled into view
 * (scripts/motion.ts with the CSS in global.css): spread them on the element,
 * e.g. `<div {...reveal('left')}>`.
 *
 * motion.ts marks these elements (data-revealed, a stagger delay in --d, the
 * tilt variables) as soon as the page loads, which can be before their React
 * island hydrates. React would then warn that the HTML has attributes it
 * didn't render; they're meant to be there, so the warning is switched off
 * for these elements only.
 */
export function reveal(from: RevealFrom = '') {
  return { 'data-reveal': from, suppressHydrationWarning: true } as const;
}
