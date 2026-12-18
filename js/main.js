/**
 * Application entry point — loaded by every page as a native ES module.
 * Boot order matters:
 *   1. inject shared navbar/footer partials
 *   2. bind navigation (needs the injected markup)
 *   3. run the page-specific module (renders dynamic content)
 *   4. start scroll reveals (observes everything rendered so far)
 */
import { loadComponents } from "./components.js";
import { initNavigation } from "./navigation.js";
import { initAnimations } from "./animations.js";
import { initInteractions } from "./interactions.js";

// Page modules are loaded on demand so each page only downloads what it uses.
const pageModules = {
  home: () => import("./pages/home.js"),
  about: () => import("./pages/about.js"),
  services: () => import("./pages/services.js"),
  astrologers: () => import("./pages/astrologers.js"),
  kundli: () => import("./pages/kundli.js"),
  horoscope: () => import("./pages/horoscope.js"),
  contact: () => import("./pages/contact.js"),
};

async function boot() {
  await loadComponents();
  initNavigation();
  initInteractions();

  const loader = pageModules[document.body.dataset.page];
  if (loader) {
    try {
      const page = await loader();
      page.init();
    } catch (error) {
      console.error("[main] Page module failed to initialise:", error);
    }
  }

  initAnimations();

  // Re-apply hash scrolling once dynamic content has rendered
  if (window.location.hash) {
    document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView();
  }
}

boot();
