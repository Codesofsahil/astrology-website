/** FAQ accordion: one item open at a time, fully keyboard accessible. */
import { qs, qsa } from "../utils/dom.js";

export function initAccordion(root) {
  if (!root) return;
  const items = qsa(".faq__item", root);

  const setOpen = (item, open) => {
    item.classList.toggle("is-open", open);
    qs(".faq__question", item).setAttribute("aria-expanded", String(open));
  };

  items.forEach((item) => {
    qs(".faq__question", item).addEventListener("click", () => {
      const open = !item.classList.contains("is-open");
      items.forEach((other) => setOpen(other, false));
      setOpen(item, open);
    });
  });
}
