import { assets, assetUrl } from "../config/asset-manifest.js";

/** querySelector shorthand */
export const qs = (selector, scope = document) => scope.querySelector(selector);

/** querySelectorAll returning a real array */
export const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

/** Escape text before interpolating into HTML strings (always use for user input). */
export function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Parse an HTML string into a DocumentFragment. */
export function htmlToFragment(html) {
  const template = document.createElement("template");
  template.innerHTML = html.trim();
  return template.content;
}

/**
 * SVG <use> icon markup from one of the sprites.
 * @param {string} name  symbol id
 * @param {{set?: "interface"|"astrology", className?: string, label?: string}} [opts]
 */
export function icon(name, { set = "interface", className = "", label = "" } = {}) {
  const href = `${assetUrl(assets.sprites[set])}#${name}`;
  const a11y = label ? `role="img" aria-label="${escapeHTML(label)}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="icon ${className}" ${a11y}><use href="${href}"></use></svg>`;
}

/** Zodiac glyph: CSS mask (see .glyph-* in horoscope.css) so it inherits currentColor. */
export function zodiacGlyph(id, className = "") {
  return `<span class="zodiac-glyph glyph-${id} ${className}" aria-hidden="true"></span>`;
}

/** Lock/unlock page scroll (mobile drawer, dialogs). */
export function setScrollLock(locked) {
  document.body.classList.toggle("is-locked", locked);
}
