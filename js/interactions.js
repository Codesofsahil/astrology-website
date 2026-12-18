/**
 * Site-wide interactions that are not tied to one page:
 * - [data-action="login"]  → explains accounts are not part of the demo
 */
import { siteConfig } from "./config/site-config.js";
import { pageUrl } from "./config/asset-manifest.js";
import { icon } from "./utils/dom.js";
import { openDialog } from "./modules/dialog.js";

function openLoginInfo() {
  openDialog({
    eyebrow: "Accounts",
    title: `Sign in to ${siteConfig.brand.name}`,
    body: `
      <p>Customer accounts — saved Kundlis, consultation history and wallet — are planned for the full product.
         Sign-in is not active in this demonstration, so no details are collected here.</p>
      <p class="demo-note">${icon("info")}Demo build: authentication will connect to the client's backend.</p>
      <div class="dialog__actions">
        <a class="btn btn--primary" href="${pageUrl("kundli.html")}">Try the free Kundli preview</a>
        <a class="btn btn--outline" href="${pageUrl("astrologers.html")}">Browse astrologers</a>
      </div>`,
  });
}

export function initInteractions() {
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-action]");
    if (!trigger) return;
    if (trigger.dataset.action === "login") openLoginInfo();
  });
}
