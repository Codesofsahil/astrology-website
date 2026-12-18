/**
 * Astrologer directory: card rendering, filtering, search, sorting and the
 * profile / booking dialogs. Used by the homepage (limited preview) and
 * astrologers.html (full directory).
 *
 * Markup contract (all optional except the grid):
 *   [data-directory]                    root, optional data-limit="4"
 *     [data-filter="search|spec|language|experience|availability|sort"]
 *     [data-directory-count]            live result count
 *     [data-directory-reset]            reset button
 *     [data-directory-grid]             cards container
 */
import { astrologers, availabilityLabels, experienceBuckets } from "../data/astrologers-data.js";
import { assets, assetUrl, pageUrl } from "../config/asset-manifest.js";
import { qs, qsa, icon, escapeHTML } from "../utils/dom.js";
import { formatCurrency, formatList } from "../utils/formatters.js";
import { debounce, wait } from "../utils/helpers.js";
import * as validate from "../utils/validators.js";
import { openDialog } from "./dialog.js";
import { bindForm, setLoading } from "./form.js";
import { observeReveals } from "../animations.js";

const unique = (list) => [...new Set(list)].sort((a, b) => a.localeCompare(b));
const allSpecs = unique(astrologers.flatMap((a) => a.specialisations));
const allLanguages = unique(astrologers.flatMap((a) => a.languages));

const ratingPlaceholder = () =>
  `<span class="rating-placeholder" aria-label="Rating placeholder — ratings appear after verified consultations">
     ${icon("star").repeat(5)}<span class="rating-placeholder__label">Ratings soon</span>
   </span>`;

function cardTemplate(a) {
  const img = assetUrl(assets.astrologer(a.portrait));
  return `
  <article class="card card--interactive astrologer-card" data-reveal>
    <div class="astrologer-card__media">
      <img src="${img}" alt="Illustrated portrait of ${escapeHTML(a.name)}" width="320" height="360" loading="lazy" decoding="async" />
      <span class="availability availability--${a.availability}"><span class="availability__dot"></span>${availabilityLabels[a.availability]}</span>
      <span class="astrologer-card__sample">Sample profile</span>
    </div>
    <div class="astrologer-card__body">
      <h3 class="astrologer-card__name">${escapeHTML(a.name)}</h3>
      <p class="astrologer-card__spec">${escapeHTML(a.specialisations.join(" · "))}</p>
      <ul class="astrologer-card__facts">
        <li>${icon("languages")}${escapeHTML(formatList(a.languages))}</li>
        <li>${icon("briefcase")}${a.experience} years experience</li>
      </ul>
      <div class="astrologer-card__footer">
        ${ratingPlaceholder()}
        <p class="price">${formatCurrency(a.price)}<small>/min*</small></p>
      </div>
    </div>
    <div class="astrologer-card__actions">
      <button class="btn btn--outline btn--sm" type="button" data-profile="${a.id}">View Profile</button>
      <button class="btn btn--primary btn--sm" type="button" data-book="${a.id}">Book Consultation</button>
    </div>
  </article>`;
}

/* ---------------------------------------------------------------- dialogs */
function openProfile(a) {
  openDialog({
    eyebrow: "Sample profile",
    title: a.name,
    body: `
      <div class="profile">
        <div class="profile__media"><img src="${assetUrl(assets.astrologer(a.portrait))}" alt="Illustrated portrait of ${escapeHTML(a.name)}" width="320" height="360" /></div>
        <div class="stack">
          <div class="profile__tags">${a.specialisations.map((s) => `<span class="pill">${escapeHTML(s)}</span>`).join("")}</div>
          <p>${escapeHTML(a.bio)}</p>
          <dl class="profile__facts">
            <div class="profile__fact"><dt>Experience</dt><dd>${a.experience} years</dd></div>
            <div class="profile__fact"><dt>Sample price</dt><dd>${formatCurrency(a.price)}/min</dd></div>
            <div class="profile__fact"><dt>Languages</dt><dd>${escapeHTML(formatList(a.languages))}</dd></div>
            <div class="profile__fact"><dt>Status</dt><dd>${availabilityLabels[a.availability]}</dd></div>
          </dl>
        </div>
      </div>
      <p class="demo-note">${icon("info")}Illustrative profile for this demo — not a real or verified practitioner.</p>
      <div class="dialog__actions">
        <button class="btn btn--primary" type="button" data-book="${a.id}">Book Consultation ${icon("arrow-right", { className: "icon--arrow" })}</button>
      </div>`,
  });
}

function openBooking(a) {
  const today = new Date().toISOString().slice(0, 10);
  const dlg = openDialog({
    eyebrow: "Book a consultation",
    title: `Consult ${a.name}`,
    body: `
      <p class="demo-note">${icon("info")}Demo flow — no booking is made and no payment is taken.</p>
      <form class="form-grid" data-booking-form>
        <div class="field">
          <label class="field__label" for="bk-name">Your name</label>
          <input class="field__input" id="bk-name" name="name" autocomplete="name" aria-describedby="bk-name-err" />
          <p class="field__error" id="bk-name-err"></p>
        </div>
        <div class="form-grid form-grid--2">
          <div class="field">
            <label class="field__label" for="bk-date">Preferred date</label>
            <input class="field__input" id="bk-date" name="date" type="date" min="${today}" aria-describedby="bk-date-err" />
            <p class="field__error" id="bk-date-err"></p>
          </div>
          <div class="field">
            <label class="field__label" for="bk-slot">Preferred time</label>
            <select class="field__select" id="bk-slot" name="slot" aria-describedby="bk-slot-err">
              <option value="">Select a slot</option>
              <option>Morning (9 AM – 12 PM)</option>
              <option>Afternoon (12 – 4 PM)</option>
              <option>Evening (4 – 8 PM)</option>
            </select>
            <p class="field__error" id="bk-slot-err"></p>
          </div>
        </div>
        <fieldset class="segmented">
          <legend class="field__label">Consultation mode</legend>
          <label class="segmented__option"><input type="radio" name="mode" value="Chat" checked /><span>${icon("message")}&nbsp;Chat</span></label>
          <label class="segmented__option"><input type="radio" name="mode" value="Call" /><span>${icon("phone")}&nbsp;Call</span></label>
          <label class="segmented__option"><input type="radio" name="mode" value="Video" /><span>${icon("video")}&nbsp;Video</span></label>
        </fieldset>
        <button class="btn btn--primary btn--block" type="submit">Request Consultation</button>
      </form>`,
  });

  const form = qs("[data-booking-form]", dlg);
  bindForm(
    form,
    { name: validate.personName, date: validate.futureDate, slot: validate.required("a time slot") },
    async (data) => {
      const button = qs('[type="submit"]', form);
      setLoading(button, true);
      await wait(900);
      form.outerHTML = `
        <div class="form-status form-status--success" role="status">
          ${icon("check-circle")}
          <div>
            <p><strong>Thank you, ${escapeHTML(data.name)}.</strong> Your request details were captured in this demo only.</p>
            <p class="text-small text-muted">Requested: ${escapeHTML(data.mode)} with ${escapeHTML(a.name)} · ${escapeHTML(data.slot)}.
            No consultation has been booked and no payment was taken. In the live product, this step connects to scheduling and payments.</p>
          </div>
        </div>
        <a class="btn btn--outline" href="${pageUrl("astrologers.html")}">Browse more astrologers</a>`;
    },
  );
}

/* ---------------------------------------------------------------- filters */
function fillSelect(select, options, allLabel) {
  if (!select || select.options.length > 1) return;
  select.innerHTML = `<option value="">${allLabel}</option>${options
    .map((o) => (typeof o === "string" ? `<option>${escapeHTML(o)}</option>` : `<option value="${o.value}">${escapeHTML(o.label)}</option>`))
    .join("")}`;
}

function matches(a, f) {
  if (f.spec && !a.specialisations.includes(f.spec)) return false;
  if (f.language && !a.languages.includes(f.language)) return false;
  if (f.availability && a.availability !== f.availability) return false;
  if (f.experience) {
    const bucket = experienceBuckets.find((b) => b.value === f.experience);
    if (bucket && (a.experience < bucket.min || a.experience >= bucket.max)) return false;
  }
  if (f.search) {
    const haystack = `${a.name} ${a.specialisations.join(" ")} ${a.languages.join(" ")}`.toLowerCase();
    if (!haystack.includes(f.search.toLowerCase().trim())) return false;
  }
  return true;
}

const sorters = {
  recommended: (a, b) => (a.availability === "online" ? -1 : 0) - (b.availability === "online" ? -1 : 0),
  "experience-desc": (a, b) => b.experience - a.experience,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
};

/**
 * @param {HTMLElement} root
 * @param {{initialSpec?: string}} [options]
 */
export function initDirectory(root, { initialSpec = "" } = {}) {
  if (!root) return;
  const grid = qs("[data-directory-grid]", root);
  const count = qs("[data-directory-count]", root);
  const limit = Number(root.dataset.limit) || Infinity;
  const controls = Object.fromEntries(qsa("[data-filter]", root).map((el) => [el.dataset.filter, el]));

  fillSelect(controls.spec, allSpecs, "All specialisations");
  fillSelect(controls.language, allLanguages, "All languages");
  fillSelect(controls.experience, experienceBuckets, "Any experience");
  fillSelect(
    controls.availability,
    Object.entries(availabilityLabels).map(([value, label]) => ({ value, label })),
    "Any availability",
  );
  if (initialSpec && controls.spec && allSpecs.includes(initialSpec)) controls.spec.value = initialSpec;

  const readFilters = () => Object.fromEntries(Object.entries(controls).map(([key, el]) => [key, el.value]));

  const render = () => {
    const filters = readFilters();
    const results = astrologers.filter((a) => matches(a, filters)).sort(sorters[filters.sort] ?? sorters.recommended);
    const shown = results.slice(0, limit);

    grid.innerHTML = shown.length
      ? shown.map(cardTemplate).join("")
      : `<div class="empty-state">${icon("search")}<p>No astrologers match these filters.</p>
         <button class="btn btn--outline btn--sm" type="button" data-directory-reset>Clear filters</button></div>`;
    if (count) {
      count.textContent =
        limit < Infinity && results.length > limit
          ? `Showing ${shown.length} of ${results.length} matching sample profiles`
          : `${results.length} sample profile${results.length === 1 ? "" : "s"} found`;
    }
    observeReveals(grid);
  };

  const reset = () => {
    Object.values(controls).forEach((el) => {
      el.value = el.dataset.filter === "sort" ? "recommended" : "";
    });
    render();
  };

  Object.values(controls).forEach((el) => {
    el.addEventListener(el.type === "search" ? "input" : "change", el.type === "search" ? debounce(render, 180) : render);
  });

  root.addEventListener("click", (event) => {
    if (event.target.closest("[data-directory-reset]")) reset();
  });

  render();
}

/* Profile / booking buttons can live in the grid or inside the dialog, so
   delegate once at document level. */
document.addEventListener("click", (event) => {
  const profileBtn = event.target.closest("[data-profile]");
  const bookBtn = event.target.closest("[data-book]");
  const id = profileBtn?.dataset.profile ?? bookBtn?.dataset.book;
  const astrologer = id && astrologers.find((a) => a.id === id);
  if (!astrologer) return;
  if (profileBtn) openProfile(astrologer);
  else openBooking(astrologer);
});
