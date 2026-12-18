/** Lightweight, accessible toast notifications. */
import { icon, escapeHTML } from "../utils/dom.js";

let region;

function ensureRegion() {
  if (region) return region;
  region = document.createElement("div");
  region.className = "toast-region";
  region.setAttribute("role", "status");
  region.setAttribute("aria-live", "polite");
  document.body.append(region);
  return region;
}

export function showToast(message, { iconName = "info", duration = 4200 } = {}) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `${icon(iconName)}<p>${escapeHTML(message)}</p>`;
  ensureRegion().append(toast);
  setTimeout(() => {
    toast.classList.add("is-leaving");
    setTimeout(() => toast.remove(), 320);
  }, duration);
}
