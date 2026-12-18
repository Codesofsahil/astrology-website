/**
 * Scroll-reveal using IntersectionObserver.
 * Elements opt in with [data-reveal] (values: "", "fade", "scale").
 * A parent with [data-reveal-stagger] staggers its revealing children.
 */
import { qsa } from "./utils/dom.js";
import { prefersReducedMotion } from "./utils/helpers.js";

let observer;

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  return observer;
}

/** Observe reveal targets inside `scope` (call again after rendering new content). */
export function observeReveals(scope = document) {
  if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
    qsa("[data-reveal]", scope).forEach((el) => el.classList.add("is-visible"));
    return;
  }
  qsa("[data-reveal-stagger]", scope).forEach((group) => {
    const step = Number(group.dataset.revealStagger) || 90;
    qsa(":scope > [data-reveal]", group).forEach((child, i) => {
      child.style.setProperty("--reveal-delay", `${Math.min(i * step, 600)}ms`);
    });
  });
  qsa("[data-reveal]:not(.is-visible)", scope).forEach((el) => getObserver().observe(el));
}

export function initAnimations() {
  document.documentElement.classList.add("js-reveal");
  observeReveals();
}
