/** Contact page: validated enquiry form (demo submission) and FAQ. */
import { siteConfig } from "../config/site-config.js";
import { qs, qsa, icon, escapeHTML } from "../utils/dom.js";
import { wait } from "../utils/helpers.js";
import * as validate from "../utils/validators.js";
import { bindForm, setLoading } from "../modules/form.js";
import { initAccordion } from "../modules/accordion.js";

function fillContactDetails() {
  const { contact } = siteConfig;
  qsa("[data-contact]").forEach((el) => {
    const key = el.dataset.contact;
    el.textContent = contact[key] ?? "";
    if (key === "email") el.href = `mailto:${contact.email}`;
    if (key === "phoneDisplay") el.href = `tel:${contact.phoneHref}`;
  });
}

export function init() {
  fillContactDetails();
  initAccordion(qs("[data-faq]"));

  const form = qs("[data-contact-form]");
  bindForm(
    form,
    {
      name: validate.personName,
      email: validate.email,
      phone: validate.phone,
      topic: validate.required("a topic"),
      message: validate.message,
    },
    async (data) => {
      const button = qs('[type="submit"]', form);
      setLoading(button, true);
      await wait(1000);
      form.outerHTML = `
        <div class="form-status form-status--success" role="status" tabindex="-1" data-contact-success>
          ${icon("check-circle")}
          <div>
            <p><strong>Thank you, ${escapeHTML(data.name)}.</strong></p>
            <p class="text-small">In this demo, messages are not sent anywhere. In the live site, this form will deliver your enquiry
            to the team's inbox and send a confirmation to ${escapeHTML(data.email)}.</p>
          </div>
        </div>`;
      qs("[data-contact-success]")?.focus();
    },
  );
}
