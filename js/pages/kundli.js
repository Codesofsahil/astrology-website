/** Kundli page: free Kundli preview, matching and FAQ. */
import { qs } from "../utils/dom.js";
import { initKundliForm } from "../modules/kundli-form.js";
import { initCompatibility } from "../modules/compatibility.js";
import { initAccordion } from "../modules/accordion.js";

export function init() {
  initKundliForm(qs("[data-kundli]"));
  initCompatibility(qs("[data-compat]"));
  initAccordion(qs("[data-faq]"));
}
