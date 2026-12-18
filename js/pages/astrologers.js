/** Astrologers page: full directory with search, filters and sorting. */
import { qs } from "../utils/dom.js";
import { getParam } from "../utils/helpers.js";
import { initDirectory } from "../modules/astrologer-directory.js";

export function init() {
  // ?spec=Kundli%20Analysis pre-selects a specialisation (used by service CTAs)
  initDirectory(qs("[data-directory]"), { initialSpec: getParam("spec") ?? "" });
}
