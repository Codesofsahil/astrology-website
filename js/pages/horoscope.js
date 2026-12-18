/**
 * Horoscope page: deep-linkable sign + period (?sign=leo&period=weekly).
 * The URL is kept in sync so a reading can be shared.
 */
import { qs } from "../utils/dom.js";
import { getParam } from "../utils/helpers.js";
import { getSign } from "../data/zodiac-data.js";
import { initHoroscope } from "../modules/horoscope-widget.js";
import { showToast } from "../modules/toast.js";

export function init() {
  const sign = getParam("sign");
  const period = getParam("period");

  initHoroscope(qs("[data-horoscope]"), {
    sign,
    period,
    showFullLink: false,
    onChange(currentSign, currentPeriod) {
      const url = new URL(window.location.href);
      url.searchParams.set("sign", currentSign);
      url.searchParams.set("period", currentPeriod);
      window.history.replaceState(null, "", url);
      document.title = `${getSign(currentSign).name} Horoscope — ${document.title.split(" — ").pop()}`;
    },
  });

  // "Copy link" shares the current sign + period
  qs("[data-horoscope]")?.addEventListener("click", async (event) => {
    if (!event.target.closest("[data-share-reading]")) return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Link to this horoscope copied to your clipboard.", { iconName: "check-circle" });
    } catch {
      showToast("Copying is not available in this browser — you can copy the address bar link instead.");
    }
  });

  // Arriving with a sign in the URL: scroll the reading into view
  if (sign && getSign(sign)) {
    qs("[data-horoscope]")?.scrollIntoView({ block: "start" });
  }
}
