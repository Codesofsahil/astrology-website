/**
 * Central asset manifest. All JavaScript-rendered asset paths come from
 * here, so renaming or replacing an asset is a one-line change.
 * Paths are relative to the site root; use assetUrl() to resolve them.
 */

// Site root = two folders above this file (js/config/ → /)
const SITE_ROOT = new URL("../../", import.meta.url);

/** Resolve a root-relative path to an absolute URL string. */
export const assetUrl = (path) => new URL(path, SITE_ROOT).href;

/** Resolve an internal page link (e.g. "about.html#team") from the root. */
export const pageUrl = (href) => (/^(https?:|mailto:|tel:|#)/.test(href) ? href : new URL(href, SITE_ROOT).href);

export const assets = Object.freeze({
  sprites: {
    interface: "assets/icons/interface/sprite.svg",
    astrology: "assets/icons/astrology/sprite.svg",
  },
  astrologer: (n) => `assets/images/astrologers/astrologer-profile-${String(n).padStart(2, "0")}.svg`,
  service: (id) => `assets/images/services/service-${id}.svg`,
  blog: (slug) => `assets/images/blog/blog-${slug}.svg`,
  hero: {
    wheel: "assets/images/hero/hero-zodiac-wheel.svg",
    mandala: "assets/images/hero/hero-golden-mandala.svg",
  },
  illustrations: {
    navagraha: "assets/images/illustrations/illustration-navagraha-arch.svg",
  },
  backgrounds: {
    cosmic: "assets/images/backgrounds/background-cosmic-texture.webp",
  },
});
