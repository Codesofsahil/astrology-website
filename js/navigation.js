/**
 * Navigation behaviour: sticky header state, desktop dropdowns, mobile
 * drawer and the dismissible announcement bar.
 * Must run AFTER components.js has injected the navbar.
 */
import { qs, qsa, setScrollLock } from "./utils/dom.js";

const ANNOUNCEMENT_KEY = "announcement-dismissed";
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

function initStickyHeader(header) {
  let ticking = false;
  const update = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}

function initDropdowns(header) {
  const items = qsa("[data-dropdown]", header);
  if (!items.length) return;

  const setOpen = (item, open) => {
    item.classList.toggle("is-open", open);
    qs("button", item).setAttribute("aria-expanded", String(open));
  };
  const closeAll = (except) => items.forEach((item) => item !== except && setOpen(item, false));

  items.forEach((item) => {
    const button = qs("button", item);
    let hoverTimer;

    button.addEventListener("click", () => {
      const open = !item.classList.contains("is-open");
      closeAll(item);
      setOpen(item, open);
    });

    // Hover intent on mouse devices only
    item.addEventListener("mouseenter", () => {
      if (!finePointer.matches) return;
      clearTimeout(hoverTimer);
      closeAll(item);
      setOpen(item, true);
    });
    item.addEventListener("mouseleave", () => {
      if (!finePointer.matches) return;
      hoverTimer = setTimeout(() => setOpen(item, false), 160);
    });

    // Close when keyboard focus leaves the dropdown
    item.addEventListener("focusout", (event) => {
      if (!item.contains(event.relatedTarget)) setOpen(item, false);
    });

    // Arrow-key access into the menu
    item.addEventListener("keydown", (event) => {
      const links = qsa(".dropdown__link", item);
      const index = links.indexOf(document.activeElement);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setOpen(item, true);
        links[(index + 1) % links.length]?.focus();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        links[(index - 1 + links.length) % links.length]?.focus();
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-dropdown]")) closeAll();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const open = items.find((item) => item.classList.contains("is-open"));
    if (open) {
      setOpen(open, false);
      qs("button", open).focus();
    }
  });
}

function initMobileNav() {
  const drawer = qs("[data-mobile-nav]");
  const toggle = qs("[data-nav-toggle]");
  if (!drawer || !toggle) return;

  const setOpen = (open) => {
    drawer.classList.toggle("is-open", open);
    drawer.inert = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    setScrollLock(open);
    if (open) {
      qs(".mobile-nav__link", drawer)?.focus({ preventScroll: true });
    } else {
      toggle.focus({ preventScroll: true });
    }
  };

  toggle.addEventListener("click", () => setOpen(!drawer.classList.contains("is-open")));
  qsa("[data-nav-close]", drawer).forEach((el) => el.addEventListener("click", () => setOpen(false)));

  drawer.addEventListener("click", (event) => {
    const expand = event.target.closest(".mobile-nav__expand");
    if (expand) {
      const sub = document.getElementById(expand.getAttribute("aria-controls"));
      const open = expand.getAttribute("aria-expanded") !== "true";
      expand.setAttribute("aria-expanded", String(open));
      sub?.classList.toggle("is-open", open);
      return;
    }
    // Close after following an in-page link (navigation to other pages unloads anyway)
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) setOpen(false);
  });

  // Close the drawer if the viewport grows to desktop size
  window.matchMedia("(min-width: 1180px)").addEventListener("change", (event) => {
    if (event.matches && drawer.classList.contains("is-open")) setOpen(false);
  });
}

function initAnnouncement() {
  const bar = qs("[data-announcement]");
  if (!bar) return;
  try {
    if (sessionStorage.getItem(ANNOUNCEMENT_KEY)) {
      bar.hidden = true;
      return;
    }
  } catch {
    /* storage unavailable (private mode) — keep the bar visible */
  }
  qs("[data-announcement-close]", bar)?.addEventListener("click", () => {
    bar.hidden = true;
    try {
      sessionStorage.setItem(ANNOUNCEMENT_KEY, "1");
    } catch {
      /* ignore */
    }
  });
}

export function initNavigation() {
  const header = qs("[data-site-header]");
  if (!header) return;
  initStickyHeader(header);
  initDropdowns(header);
  initMobileNav();
  initAnnouncement();
}
