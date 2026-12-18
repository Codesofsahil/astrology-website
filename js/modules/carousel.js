/**
 * Testimonial carousel: prev/next, dots, keyboard arrows, swipe, and gentle
 * autoplay that pauses on hover/focus and is disabled for reduced motion.
 *
 * Markup contract: [data-carousel] with [data-carousel-track],
 * [data-carousel-prev], [data-carousel-next], [data-carousel-dots].
 */
import { qs, qsa, icon, escapeHTML } from "../utils/dom.js";
import { initials } from "../utils/formatters.js";
import { prefersReducedMotion } from "../utils/helpers.js";

const AUTOPLAY_MS = 7000;

const slideTemplate = (t, i, total) => `
  <li class="carousel__slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${total}">
    <figure class="testimonial">
      <span class="testimonial__mark" aria-hidden="true">“</span>
      <span class="testimonial__topic">${escapeHTML(t.topic)}</span>
      <blockquote class="testimonial__quote">${escapeHTML(t.quote)}</blockquote>
      <span class="rating-placeholder" aria-label="Rating placeholder">${icon("star").repeat(5)}</span>
      <figcaption class="testimonial__author">
        <span class="avatar-initials" aria-hidden="true">${initials(t.name)}</span>
        <span><span class="testimonial__name">${escapeHTML(t.name)}</span><br /><span class="testimonial__location">${escapeHTML(t.location)}</span></span>
      </figcaption>
    </figure>
  </li>`;

export function initCarousel(root, items) {
  if (!root || !items?.length) return;
  const track = qs("[data-carousel-track]", root);
  const dots = qs("[data-carousel-dots]", root);
  const prev = qs("[data-carousel-prev]", root);
  const next = qs("[data-carousel-next]", root);
  let index = 0;
  let timer;

  track.innerHTML = items.map((t, i) => slideTemplate(t, i, items.length)).join("");
  dots.innerHTML = items
    .map((_, i) => `<button class="carousel__dot" type="button" aria-label="Show testimonial ${i + 1}" data-index="${i}"></button>`)
    .join("");
  const slides = qsa(".carousel__slide", track);

  const go = (target) => {
    index = (target + items.length) % items.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    slides.forEach((slide, i) => {
      slide.inert = i !== index;
      slide.setAttribute("aria-hidden", String(i !== index));
    });
    qsa(".carousel__dot", dots).forEach((dot, i) => dot.setAttribute("aria-current", String(i === index)));
  };

  const stop = () => clearInterval(timer);
  const start = () => {
    stop();
    if (!prefersReducedMotion()) timer = setInterval(() => go(index + 1), AUTOPLAY_MS);
  };

  prev?.addEventListener("click", () => {
    go(index - 1);
    start();
  });
  next?.addEventListener("click", () => {
    go(index + 1);
    start();
  });
  dots.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-index]");
    if (dot) {
      go(Number(dot.dataset.index));
      start();
    }
  });
  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") go(index - 1);
    if (event.key === "ArrowRight") go(index + 1);
  });

  // Pause while the user is engaging with it
  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", start);

  // Swipe support
  let startX = null;
  track.addEventListener("pointerdown", (event) => {
    startX = event.clientX;
  });
  track.addEventListener("pointerup", (event) => {
    if (startX === null) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 50) go(index + (delta < 0 ? 1 : -1));
    startX = null;
  });

  // Only autoplay while visible
  new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop())).observe(root);

  go(0);
}
