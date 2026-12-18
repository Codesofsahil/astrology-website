/** About page: renders the "what we offer" links from the services data. */
import { services } from "../data/services-data.js";
import { assets, assetUrl, pageUrl } from "../config/asset-manifest.js";
import { qs, escapeHTML } from "../utils/dom.js";

export function init() {
  const list = qs("[data-related-services]");
  if (!list) return;
  list.innerHTML = services
    .map(
      (s) => `
      <a class="card card--interactive related-link" href="${pageUrl(`services.html#${s.id}`)}" data-reveal>
        <img src="${assetUrl(assets.service(s.id))}" alt="" width="56" height="56" loading="lazy" />
        <h3>${escapeHTML(s.title)}</h3>
      </a>`,
    )
    .join("");
}
