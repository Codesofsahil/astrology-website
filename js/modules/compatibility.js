/**
 * Kundli compatibility (Guna Milan) demo. Validates both people's details,
 * then shows a fixed SAMPLE result — no matching is calculated.
 *
 * Markup contract: [data-compat] containing form[data-compat-form] and
 * [data-compat-result].
 */
import { qs, icon, escapeHTML } from "../utils/dom.js";
import { wait } from "../utils/helpers.js";
import { pageUrl } from "../config/asset-manifest.js";
import * as validate from "../utils/validators.js";
import { bindForm, resetForm, setLoading } from "./form.js";

// The eight Ashtakoota categories with their traditional maximum points and
// a fixed sample score for the preview.
const SAMPLE_KOOTAS = [
  { name: "Varna", max: 1, sample: 1 },
  { name: "Vashya", max: 2, sample: 2 },
  { name: "Tara", max: 3, sample: 1.5 },
  { name: "Yoni", max: 4, sample: 3 },
  { name: "Graha Maitri", max: 5, sample: 4 },
  { name: "Gana", max: 6, sample: 6 },
  { name: "Bhakoot", max: 7, sample: 7 },
  { name: "Nadi", max: 8, sample: 0 },
];

const total = SAMPLE_KOOTAS.reduce((sum, k) => sum + k.sample, 0);

function resultTemplate(data) {
  const p1 = escapeHTML(data.p1name);
  const p2 = escapeHTML(data.p2name);
  return `
    <div class="compat-result" tabindex="-1">
      <div class="compat-result__summary">
        <div class="score-ring" style="--value:${Math.round((total / 36) * 100)}" role="img" aria-label="Sample score ${total} out of 36">
          <div><span class="score-ring__value">${total}</span><span class="score-ring__label">of 36 · sample</span></div>
        </div>
        <div class="stack">
          <span class="eyebrow">Sample compatibility preview</span>
          <h3>${p1} &amp; ${p2}</h3>
          <p>This preview shows how a Guna Milan report is presented: all eight kootas, their traditional maximum points, and notes an astrologer would discuss.
             In this sample, Nadi shows 0 points — an example of a factor an astrologer would explain in context.</p>
        </div>
      </div>
      <ul class="koota-list">
        ${SAMPLE_KOOTAS.map(
          (k) => `<li class="koota"><span>${k.name}</span>
            <span class="koota__bar"><span style="width:${(k.sample / k.max) * 100}%"></span></span>
            <span class="koota__score">${k.sample}/${k.max}</span></li>`,
        ).join("")}
      </ul>
      <p class="demo-note">${icon("info")}Sample result for demonstration — not calculated from the details entered.</p>
      <div class="cluster">
        <a class="btn btn--primary" href="${pageUrl("astrologers.html?spec=Marriage%20%26%20Compatibility")}">Consult a matching expert ${icon("arrow-right", { className: "icon--arrow" })}</a>
        <button class="btn btn--outline" type="button" data-compat-reset>Check another match</button>
      </div>
    </div>`;
}

export function initCompatibility(root) {
  if (!root) return;
  const form = qs("[data-compat-form]", root);
  const result = qs("[data-compat-result]", root);
  if (!form || !result) return;

  bindForm(
    form,
    {
      p1name: validate.personName,
      p1dob: validate.pastDate,
      p1tob: validate.time,
      p1place: validate.place,
      p2name: validate.personName,
      p2dob: validate.pastDate,
      p2tob: validate.time,
      p2place: validate.place,
    },
    async (data) => {
      const button = qs('[type="submit"]', form);
      setLoading(button, true);
      await wait(1300);
      setLoading(button, false);
      form.hidden = true;
      result.hidden = false;
      result.innerHTML = resultTemplate(data);
      const panel = qs(".compat-result", result);
      panel.focus({ preventScroll: true });
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    },
  );

  result.addEventListener("click", (event) => {
    if (!event.target.closest("[data-compat-reset]")) return;
    resetForm(form);
    result.hidden = true;
    result.innerHTML = "";
    form.hidden = false;
    form.elements.p1name.focus();
  });
}
