/**
 * Astrology insights: category filter chips, article cards and an article
 * preview dialog. Markup contract: [data-blog] containing
 * [data-blog-filters] and [data-blog-grid]; optional data-limit.
 */
import { posts, blogCategories } from "../data/blog-data.js";
import { assets, assetUrl, pageUrl } from "../config/asset-manifest.js";
import { qs, qsa, icon, escapeHTML } from "../utils/dom.js";
import { openDialog } from "./dialog.js";
import { observeReveals } from "../animations.js";

const cardTemplate = (p) => `
  <article class="card card--interactive blog-card" data-reveal>
    <div class="blog-card__media">
      <img src="${assetUrl(assets.blog(p.slug))}" alt="" width="800" height="500" loading="lazy" decoding="async" />
      <span class="blog-card__category">${escapeHTML(p.category)}</span>
    </div>
    <div class="card__body blog-card__body">
      <p class="blog-card__meta"><span>${escapeHTML(p.date)}</span><span aria-hidden="true">·</span><span>${escapeHTML(p.readTime)}</span></p>
      <h3 class="blog-card__title">${escapeHTML(p.title)}</h3>
      <p class="card__text">${escapeHTML(p.excerpt)}</p>
      <button class="btn btn--ghost blog-card__more" type="button" data-article="${p.slug}" aria-label="Read more: ${escapeHTML(p.title)}">
        Read More ${icon("arrow-right", { className: "icon--arrow" })}
      </button>
    </div>
  </article>`;

function openArticle(post) {
  openDialog({
    eyebrow: post.category,
    title: post.title,
    body: `
      <div class="dialog__media"><img src="${assetUrl(assets.blog(post.slug))}" alt="" width="800" height="500" /></div>
      <div class="prose">${post.body.map((para) => `<p>${escapeHTML(para)}</p>`).join("")}</div>
      <p class="demo-note">${icon("info")}Article preview — full articles will be published in the live blog.</p>
      <div class="dialog__actions">
        <a class="btn btn--primary" href="${pageUrl("astrologers.html")}">Talk to an astrologer</a>
      </div>`,
  });
}

export function initBlog(root) {
  if (!root) return;
  const grid = qs("[data-blog-grid]", root);
  const filters = qs("[data-blog-filters]", root);
  const limit = Number(root.dataset.limit) || Infinity;
  let active = "All";

  const render = () => {
    const list = posts.filter((p) => active === "All" || p.category === active).slice(0, limit);
    grid.innerHTML = list.length
      ? list.map(cardTemplate).join("")
      : `<div class="empty-state">${icon("sparkle")}<p>Articles in “${escapeHTML(active)}” are coming soon.</p></div>`;
    observeReveals(grid);
  };

  if (filters) {
    filters.innerHTML = ["All", ...blogCategories]
      .map((c) => `<button class="chip" type="button" data-category="${escapeHTML(c)}" aria-pressed="${c === active}">${escapeHTML(c)}</button>`)
      .join("");
    filters.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-category]");
      if (!chip) return;
      active = chip.dataset.category;
      qsa("[data-category]", filters).forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      render();
    });
  }

  grid.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-article]");
    const post = btn && posts.find((p) => p.slug === btn.dataset.article);
    if (post) openArticle(post);
  });

  render();
}
