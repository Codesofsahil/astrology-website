/** Homepage: composes the shared modules for each section. */
import { services } from "../data/services-data.js";
import { samplePanchang } from "../data/panchang-data.js";
import { testimonials } from "../data/testimonials-data.js";
import { assets, assetUrl, pageUrl } from "../config/asset-manifest.js";
import { qs, icon, escapeHTML } from "../utils/dom.js";
import { initDirectory } from "../modules/astrologer-directory.js";
import { initKundliForm } from "../modules/kundli-form.js";
import { initHoroscope } from "../modules/horoscope-widget.js";
import { initCompatibility } from "../modules/compatibility.js";
import { initCarousel } from "../modules/carousel.js";
import { initBlog } from "../modules/blog.js";

const serviceCard = (s, i) => `
  <article class="card card--interactive service-card" data-reveal>
    <span class="service-card__index">${String(i + 1).padStart(2, "0")}</span>
    <img class="service-card__emblem" src="${assetUrl(assets.service(s.id))}" alt="" width="96" height="96" loading="lazy" />
    <h3 class="service-card__title">${escapeHTML(s.title)}</h3>
    <p class="service-card__text">${escapeHTML(s.short)}</p>
    <a class="btn btn--ghost service-card__link" href="${pageUrl(`services.html#${s.id}`)}">
      Explore <span class="visually-hidden">${escapeHTML(s.title)}</span>${icon("arrow-right", { className: "icon--arrow" })}
    </a>
  </article>`;

function renderServices() {
  const grid = qs("[data-services-grid]");
  if (grid) grid.innerHTML = services.map(serviceCard).join("");
}

function renderPanchang() {
  const root = qs("[data-panchang]");
  if (!root) return;
  const p = samplePanchang;
  qs("[data-panchang-day]", root).innerHTML = `
    <span class="panchang__day-icon">${icon("sun")}</span>
    <span>
      <span class="panchang__day-name">${p.weekday} <span class="text-small">(${p.weekdayEnglish})</span></span><br />
      <span class="text-small">${p.location}</span>
    </span>`;
  qs("[data-panchang-grid]", root).innerHTML = p.items
    .map(
      (item) => `
      <div class="panchang-item${item.tone ? ` panchang-item--${item.tone}` : ""}" data-reveal>
        <span class="panchang-item__label">${item.label} <span class="devanagari">${item.hindi}</span></span>
        <span class="panchang-item__value">${item.value}</span>
        <span class="panchang-item__note">${item.note}</span>
      </div>`,
    )
    .join("");
}

export function init() {
  renderServices();
  initDirectory(qs("[data-directory]"));
  initKundliForm(qs("[data-kundli]"));
  initHoroscope(qs("[data-horoscope]"), { showFullLink: true });
  initCompatibility(qs("[data-compat]"));
  renderPanchang();
  initCarousel(qs("[data-carousel]"), testimonials);
  initBlog(qs("[data-blog]"));
}
