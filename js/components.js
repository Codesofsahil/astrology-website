/**
 * Shared component loader.
 * Fetches components/*.html partials, resolves their root-relative paths so
 * they work from any folder depth, fills brand values from site-config and
 * renders menus from navigation-config.
 */
import { siteConfig } from "./config/site-config.js";
import { primaryNav, footerNav } from "./config/navigation-config.js";
import { assetUrl, pageUrl } from "./config/asset-manifest.js";
import { qs, qsa, icon, escapeHTML, htmlToFragment } from "./utils/dom.js";

const PARTIALS = {
  navbar: "components/navbar.html",
  footer: "components/footer.html",
};

const ABSOLUTE = /^(?:[a-z]+:|\/\/|#|\/)/i;

const readPath = (obj, path) => path.split(".").reduce((value, key) => value?.[key], obj);

/** Rewrite relative href/src attributes (including SVG <use>) against the site root. */
function resolvePaths(scope) {
  qsa("[href], [src]", scope).forEach((node) => {
    ["href", "src"].forEach((attr) => {
      const value = node.getAttribute(attr);
      if (value && !ABSOLUTE.test(value)) {
        node.setAttribute(attr, attr === "src" || value.startsWith("assets/") ? assetUrl(value) : pageUrl(value));
      }
    });
  });
}

/** Fill data-site* placeholders from site-config. */
function applySiteConfig(scope) {
  qsa("[data-site]", scope).forEach((node) => {
    node.textContent = readPath(siteConfig, node.dataset.site) ?? "";
  });
  qsa("[data-site-href]", scope).forEach((node) => {
    node.setAttribute("href", pageUrl(readPath(siteConfig, node.dataset.siteHref)));
  });
  qsa("[data-site-src]", scope).forEach((node) => {
    node.setAttribute("src", assetUrl(readPath(siteConfig, node.dataset.siteSrc)));
  });
  qsa("[data-site-mailto]", scope).forEach((node) => {
    node.setAttribute("href", `mailto:${readPath(siteConfig, node.dataset.siteMailto)}`);
  });
  qsa("[data-site-tel]", scope).forEach((node) => {
    node.setAttribute("href", `tel:${readPath(siteConfig, node.dataset.siteTel)}`);
  });
  qsa("[data-brand-link]", scope).forEach((node) => {
    node.setAttribute("aria-label", `${siteConfig.brand.name} — home`);
  });
}

const currentPage = () => document.body.dataset.page;

function renderDesktopNav(list) {
  const page = currentPage();
  list.innerHTML = primaryNav
    .map((item, index) => {
      const active = item.page === page;
      if (!item.children) {
        return `<li class="nav-item"><a class="nav-link" href="${pageUrl(item.href)}"${active ? ' aria-current="page"' : ""}>${escapeHTML(item.label)}</a></li>`;
      }
      const id = `nav-dropdown-${index}`;
      const links = [{ label: `All ${item.label}`, href: item.href, icon: "arrow-right", set: "interface" }, ...item.children]
        .map(
          (child) =>
            `<li><a class="dropdown__link" href="${pageUrl(child.href)}">${icon(child.icon, { set: child.set })}${escapeHTML(child.label)}</a></li>`,
        )
        .join("");
      return `<li class="nav-item nav-item--dropdown" data-dropdown>
          <button class="nav-link" type="button" aria-expanded="false" aria-controls="${id}"${active ? ' aria-current="page"' : ""}>
            ${escapeHTML(item.label)}${icon("chevron-down")}
          </button>
          <ul class="dropdown" id="${id}">${links}</ul>
        </li>`;
    })
    .join("");
}

function renderMobileNav(list) {
  const page = currentPage();
  list.innerHTML = primaryNav
    .map((item, index) => {
      const current = item.page === page ? ' aria-current="page"' : "";
      const link = `<a class="mobile-nav__link" href="${pageUrl(item.href)}"${current}>${escapeHTML(item.label)}</a>`;
      if (!item.children) return `<li class="mobile-nav__item">${link}</li>`;
      const id = `mobile-sub-${index}`;
      const children = item.children
        .map((child) => `<li><a href="${pageUrl(child.href)}">${escapeHTML(child.label)}</a></li>`)
        .join("");
      return `<li class="mobile-nav__item">
          <div class="mobile-nav__row">${link}
            <button class="mobile-nav__expand" type="button" aria-expanded="false" aria-controls="${id}" aria-label="Show ${escapeHTML(item.label)} links">${icon("chevron-down")}</button>
          </div>
          <div class="mobile-nav__sub" id="${id}"><ul>${children}</ul></div>
        </li>`;
    })
    .join("");
}

function renderFooter(scope) {
  qsa("[data-footer-list]", scope).forEach((list) => {
    const links = footerNav[list.dataset.footerList] ?? [];
    list.innerHTML = links.map((l) => `<li><a href="${pageUrl(l.href)}">${escapeHTML(l.label)}</a></li>`).join("");
  });
  const socials = qs("[data-footer-socials]", scope);
  if (socials) {
    socials.innerHTML = siteConfig.social
      .map(
        (s) =>
          `<li><a href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(s.label)} (opens in a new tab)">${icon(s.icon)}</a></li>`,
      )
      .join("");
  }
  const year = qs("[data-year]", scope);
  if (year) year.textContent = String(new Date().getFullYear());
}

async function loadPartial(name) {
  const response = await fetch(assetUrl(PARTIALS[name]));
  if (!response.ok) throw new Error(`${name} partial: HTTP ${response.status}`);
  const fragment = htmlToFragment(await response.text());
  resolvePaths(fragment);
  applySiteConfig(fragment);
  return fragment;
}

function showLoadError(slot, name) {
  const message = document.createElement("p");
  message.className = "load-error";
  message.textContent =
    window.location.protocol === "file:"
      ? `The ${name} could not load because the page was opened directly from disk. Please run the site through a local web server (see README).`
      : `The ${name} could not be loaded. Please refresh the page.`;
  slot.replaceWith(message);
}

/**
 * Inject all [data-component] slots. Resolves once every partial has been
 * inserted (or replaced with an error message) so callers can safely bind
 * event listeners afterwards.
 */
export async function loadComponents() {
  const slots = qsa("[data-component]");
  await Promise.all(
    slots.map(async (slot) => {
      const name = slot.dataset.component;
      try {
        const fragment = await loadPartial(name);
        if (name === "navbar") {
          renderDesktopNav(qs("[data-nav-desktop]", fragment));
          renderMobileNav(qs("[data-nav-mobile]", fragment));
        }
        if (name === "footer") renderFooter(fragment);
        slot.replaceWith(fragment);
      } catch (error) {
        console.error(`[components] Failed to load "${name}":`, error);
        showLoadError(slot, name);
      }
    }),
  );
}
