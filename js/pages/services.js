/** Services page: quick-jump chips and a detailed row per service. */
import { services } from "../data/services-data.js";
import { assets, assetUrl, pageUrl } from "../config/asset-manifest.js";
import { qs, icon, escapeHTML } from "../utils/dom.js";

const detailTemplate = (s) => `
  <article class="service-detail" id="${s.id}" data-reveal>
    <div class="service-detail__media">
      <img src="${assetUrl(assets.service(s.id))}" alt="${escapeHTML(s.title)} emblem" width="220" height="220" loading="lazy" />
    </div>
    <div class="service-detail__content">
      <h2 class="h3">${escapeHTML(s.title)}</h2>
      <p class="lead">${escapeHTML(s.short)}</p>
      <p>${escapeHTML(s.description)}</p>
      <h3 class="h4">What you can expect</h3>
      <ul class="service-detail__benefits">
        ${s.benefits.map((b) => `<li>${icon("check")}<span>${escapeHTML(b)}</span></li>`).join("")}
      </ul>
      <div class="service-detail__actions">
        <a class="btn btn--primary" href="${pageUrl(`astrologers.html?spec=${encodeURIComponent(s.title)}`)}">Consult for ${escapeHTML(s.title)} ${icon("arrow-right", { className: "icon--arrow" })}</a>
        <a class="btn btn--outline" href="${pageUrl("kundli.html#free-kundli")}">Start with a free Kundli</a>
      </div>
    </div>
  </article>`;

export function init() {
  const index = qs("[data-service-index]");
  const list = qs("[data-service-list]");
  if (index) {
    index.innerHTML = services.map((s) => `<a class="chip" href="#${s.id}">${escapeHTML(s.title)}</a>`).join("");
  }
  if (list) list.innerHTML = services.map(detailTemplate).join("");
}
