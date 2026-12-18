/**
 * Free Kundli form with validation, loading state and a clearly labelled
 * SAMPLE chart preview. No astrological calculation is performed: the chart
 * and values below are fixed placeholders until a Kundli API is integrated.
 *
 * Markup contract: [data-kundli] containing form[data-kundli-form] and
 * [data-kundli-result].
 */
import { qs, icon, escapeHTML } from "../utils/dom.js";
import { formatDate, formatTime } from "../utils/formatters.js";
import { wait } from "../utils/helpers.js";
import { pageUrl } from "../config/asset-manifest.js";
import * as validate from "../utils/validators.js";
import { bindForm, resetForm, setLoading } from "./form.js";

// Fixed sample placements (house number → planets) for the preview chart.
const SAMPLE_HOUSES = { 1: "Lg", 2: "", 3: "Ma", 4: "Mo", 5: "", 6: "", 7: "Sa", 8: "", 9: "Ju", 10: "Su Me", 11: "Ve", 12: "Ra" };
const SAMPLE_FACTS = [
  ["Lagna", "Sample"],
  ["Moon sign", "Sample"],
  ["Nakshatra", "Sample"],
  ["Dasha", "Sample"],
];

// Centre points of the 12 houses in a North Indian chart (viewBox 0 0 300 300)
const HOUSE_POS = {
  1: [150, 80], 2: [75, 40], 3: [40, 75], 4: [80, 150], 5: [40, 225], 6: [75, 262],
  7: [150, 222], 8: [225, 262], 9: [262, 225], 10: [222, 150], 11: [262, 75], 12: [225, 40],
};

export function kundliChartSVG() {
  const labels = Object.entries(HOUSE_POS)
    .map(
      ([house, [x, y]]) =>
        `<text class="house-num" x="${x}" y="${y - 12}" text-anchor="middle">${house}</text>
         <text x="${x}" y="${y + 4}" text-anchor="middle">${SAMPLE_HOUSES[house]}</text>`,
    )
    .join("");
  return `
    <svg class="kundli-chart" viewBox="0 0 300 300" role="img" aria-label="Sample North Indian style Kundli chart (placeholder values)">
      <g fill="none" stroke="currentColor" stroke-width="1.4">
        <rect x="4" y="4" width="292" height="292" rx="4"/>
        <path d="M4 4l292 292M296 4L4 296M150 4l146 146-146 146L4 150z"/>
      </g>
      ${labels}
    </svg>`;
}

function resultTemplate(data) {
  const details = [formatDate(data.dob), formatTime(data.tob), data.place].filter(Boolean).map(escapeHTML).join(" · ");
  return `
    <div class="result-panel" tabindex="-1">
      <div class="result-panel__head">
        <div>
          <span class="eyebrow">Sample preview</span>
          <h3>Prepared for ${escapeHTML(data.name)}</h3>
          <p class="text-small text-muted">${details}</p>
        </div>
      </div>
      ${kundliChartSVG()}
      <dl class="result-facts">
        ${SAMPLE_FACTS.map(([k, v]) => `<div class="result-fact"><dt>${k}</dt><dd>${v}</dd></div>`).join("")}
      </dl>
      <p class="demo-note">${icon("info")}This is a design preview with placeholder values — it is not calculated from your birth details.</p>
      <div class="cluster">
        <a class="btn btn--primary" href="${pageUrl("astrologers.html?spec=Kundli%20Analysis")}">Discuss with an astrologer ${icon("arrow-right", { className: "icon--arrow" })}</a>
        <button class="btn btn--outline" type="button" data-kundli-reset>Start over</button>
      </div>
    </div>`;
}

const placeholderTemplate = () => `
  <div class="loading-state">
    ${kundliChartSVG()}
    <p>Enter your birth details to see how your Kundli preview will look.</p>
  </div>`;

export function initKundliForm(root) {
  if (!root) return;
  const form = qs("[data-kundli-form]", root);
  const result = qs("[data-kundli-result]", root);
  if (!form || !result) return;

  result.innerHTML = placeholderTemplate();

  bindForm(
    form,
    { name: validate.personName, dob: validate.pastDate, tob: validate.time, place: validate.place },
    async (data) => {
      const button = qs('[type="submit"]', form);
      setLoading(button, true);
      result.innerHTML = `<div class="loading-state" role="status"><span class="loading-state__orb"></span><p>Preparing your sample preview…</p></div>`;
      await wait(1400);
      result.innerHTML = resultTemplate(data);
      setLoading(button, false);
      const panel = qs(".result-panel", result);
      panel.focus({ preventScroll: true });
      if (window.matchMedia("(max-width: 1023px)").matches) panel.scrollIntoView({ behavior: "smooth", block: "start" });
    },
  );

  result.addEventListener("click", (event) => {
    if (!event.target.closest("[data-kundli-reset]")) return;
    resetForm(form);
    result.innerHTML = placeholderTemplate();
    form.elements.name.focus();
  });
}
