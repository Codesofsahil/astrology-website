/**
 * Single reusable modal built on the native <dialog> element
 * (focus trapping, Escape-to-close and focus return come from the browser).
 */
import { icon, escapeHTML } from "../utils/dom.js";

let dialog;

function ensureDialog() {
  if (dialog) return dialog;
  dialog = document.createElement("dialog");
  dialog.className = "dialog";
  dialog.setAttribute("aria-labelledby", "dialog-title");
  document.body.append(dialog);

  // Close on backdrop click
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  // "close" fires asynchronously: don't wipe a dialog that was reopened meanwhile
  dialog.addEventListener("close", () => {
    if (!dialog.open) dialog.innerHTML = "";
  });
  return dialog;
}

/**
 * Open the dialog.
 * @param {{title: string, body: string, eyebrow?: string}} options  body is trusted HTML
 * @returns {HTMLDialogElement}
 */
export function openDialog({ title, body, eyebrow = "" }) {
  const el = ensureDialog();
  el.innerHTML = `
    <div class="dialog__inner">
      <div class="dialog__head">
        <div class="stack">
          ${eyebrow ? `<span class="eyebrow">${escapeHTML(eyebrow)}</span>` : ""}
          <h2 class="dialog__title" id="dialog-title">${escapeHTML(title)}</h2>
        </div>
        <button class="icon-btn dialog__close" type="button" aria-label="Close dialog" data-dialog-close>${icon("close")}</button>
      </div>
      <div class="dialog__body stack">${body}</div>
    </div>`;
  el.querySelector("[data-dialog-close]").addEventListener("click", () => el.close());
  if (!el.open) el.showModal();
  el.querySelector(".dialog__inner").scrollTop = 0;
  return el;
}

export const closeDialog = () => dialog?.open && dialog.close();
