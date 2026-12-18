/** Delay a function until calls stop for `wait` ms. */
export function debounce(fn, wait = 200) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

/** Promise-based pause — used to simulate network latency in demo flows. */
export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Small deterministic string hash (for stable sample-content selection). */
export function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Pick an item from a list deterministically from a seed string. */
export const pick = (list, seed) => list[hashString(seed) % list.length];

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Read a URL search parameter from the current page. */
export const getParam = (name) => new URLSearchParams(window.location.search).get(name);
