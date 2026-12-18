/**
 * Interactive horoscope: period tabs + 12-sign grid + reading panel.
 *
 * Markup contract:
 *   [data-horoscope]
 *     [data-horoscope-tabs]      tablist container
 *     [data-horoscope-grid]      <ul> for sign cards
 *     [data-horoscope-reading]   reading panel (role=tabpanel)
 */
import { zodiacSigns, getSign } from "../data/zodiac-data.js";
import { periods, getReading } from "../data/horoscope-data.js";
import { pageUrl } from "../config/asset-manifest.js";
import { qs, qsa, icon, zodiacGlyph, escapeHTML } from "../utils/dom.js";
import { formatShortDate } from "../utils/formatters.js";

function periodSubtitle(periodId) {
  const now = new Date();
  if (periodId === "tomorrow") {
    const t = new Date(now);
    t.setDate(now.getDate() + 1);
    return formatShortDate(t);
  }
  if (periodId === "weekly") {
    const end = new Date(now);
    end.setDate(now.getDate() + 6);
    return `${formatShortDate(now)} – ${formatShortDate(end)}`;
  }
  if (periodId === "monthly") return now.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  return formatShortDate(now);
}

function cardTemplate(sign, active) {
  return `
    <li data-reveal>
      <button class="zodiac-card" type="button" data-sign="${sign.id}" aria-pressed="${active}">
        ${zodiacGlyph(sign.id, "zodiac-card__glyph")}
        <span class="zodiac-card__name">${sign.name}</span>
        <span class="zodiac-card__dates"><span class="devanagari">${sign.hindi}</span> · ${sign.dates}</span>
        <span class="zodiac-card__desc">${sign.trait}</span>
        <span class="zodiac-card__cta">Explore →</span>
      </button>
    </li>`;
}

function readingTemplate(signId, periodId, { showFullLink }) {
  const r = getReading(signId, periodId);
  const period = periods.find((p) => p.id === periodId);
  const fullHref = pageUrl(`horoscope.html?sign=${signId}&period=${periodId}`);
  return `
    <div class="reading__head">
      <span class="reading__glyph">${zodiacGlyph(signId)}</span>
      <div>
        <h3 class="reading__title">${r.sign.name} <span class="devanagari text-small text-muted">${r.sign.hindi}</span></h3>
        <p class="reading__sub">${period.label} · ${escapeHTML(periodSubtitle(periodId))}</p>
      </div>
    </div>
    <p class="reading__text">${escapeHTML(r.text)}</p>
    <div class="reading__focus">${r.focus.map((f) => `<span class="pill">${icon("sparkle")}${f}</span>`).join("")}</div>
    <dl class="reading__meta">
      <div><dt>Element</dt><dd>${r.sign.element}</dd></div>
      <div><dt>Ruling planet</dt><dd>${r.sign.ruler}</dd></div>
      <div><dt>Colour (sample)</dt><dd>${r.colour}</dd></div>
      <div><dt>Mood (sample)</dt><dd>${r.mood}</dd></div>
    </dl>
    <p class="demo-note">${icon("info")}Illustrative sample text — not a personalised or calculated reading.</p>
    <div class="reading__actions">
      ${showFullLink ? `<a class="btn btn--outline btn--sm" href="${fullHref}">Full horoscope ${icon("arrow-right", { className: "icon--arrow" })}</a>` : ""}
      ${showFullLink ? "" : `<button class="btn btn--outline btn--sm" type="button" data-share-reading>${icon("external")} Copy link</button>`}
      <a class="btn btn--primary btn--sm" href="${pageUrl("astrologers.html")}">Ask an astrologer</a>
    </div>`;
}

/**
 * @param {HTMLElement} root
 * @param {{sign?: string, period?: string, showFullLink?: boolean, onChange?: (sign: string, period: string) => void}} [options]
 */
export function initHoroscope(root, options = {}) {
  if (!root) return;
  const tabs = qs("[data-horoscope-tabs]", root);
  const grid = qs("[data-horoscope-grid]", root);
  const panel = qs("[data-horoscope-reading]", root);
  const uid = root.id || "horoscope";

  const state = {
    sign: getSign(options.sign) ? options.sign : "aries",
    period: periods.some((p) => p.id === options.period) ? options.period : "today",
  };

  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", "Horoscope period");
  tabs.innerHTML = periods
    .map(
      (p) =>
        `<button class="tab" type="button" role="tab" id="${uid}-tab-${p.id}" data-period="${p.id}" aria-controls="${uid}-panel">${p.label}</button>`,
    )
    .join("");
  panel.id = `${uid}-panel`;
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-live", "polite");

  grid.innerHTML = zodiacSigns.map((s) => cardTemplate(s, s.id === state.sign)).join("");

  const render = () => {
    qsa("[role=tab]", tabs).forEach((tab) => {
      const selected = tab.dataset.period === state.period;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", `${uid}-tab-${state.period}`);
    qsa("[data-sign]", grid).forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.sign === state.sign)));
    panel.innerHTML = readingTemplate(state.sign, state.period, options);
    options.onChange?.(state.sign, state.period);
  };

  tabs.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-period]");
    if (!tab) return;
    state.period = tab.dataset.period;
    render();
  });

  // Arrow keys move between tabs (WAI-ARIA tabs pattern)
  tabs.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const list = qsa("[role=tab]", tabs);
    const index = list.findIndex((t) => t.dataset.period === state.period);
    const next =
      event.key === "Home" ? 0 : event.key === "End" ? list.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + list.length) % list.length;
    state.period = list[next].dataset.period;
    render();
    list[next].focus();
  });

  grid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-sign]");
    if (!card) return;
    state.sign = card.dataset.sign;
    render();
    // On stacked (mobile/tablet) layouts, bring the reading into view
    if (window.matchMedia("(max-width: 1099px)").matches) {
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  render();
}
