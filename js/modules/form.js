/**
 * Declarative form validation.
 * bindForm(form, { fieldName: validatorFn }, onValid)
 *  - validates on blur, re-validates on input once a field has an error
 *  - on submit focuses the first invalid field and shakes the form
 *  - onValid(data, form) receives a plain object of the form values
 */
import { qs } from "../utils/dom.js";

function setFieldError(input, message) {
  const field = input.closest(".field");
  const errorEl = field ? qs(".field__error", field) : null;
  input.setAttribute("aria-invalid", message ? "true" : "false");
  field?.classList.toggle("has-error", Boolean(message));
  if (errorEl) errorEl.textContent = message;
}

function validateField(form, name, validator) {
  const input = form.elements[name];
  if (!input) return "";
  const message = validator(input.value);
  setFieldError(input, message);
  return message;
}

export function bindForm(form, schema, onValid) {
  if (!form) return;
  form.noValidate = true;

  Object.entries(schema).forEach(([name, validator]) => {
    const input = form.elements[name];
    if (!input) return;
    input.addEventListener("blur", () => validateField(form, name, validator));
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") validateField(form, name, validator);
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const invalid = Object.entries(schema).filter(([name, validator]) => validateField(form, name, validator));
    if (invalid.length) {
      form.elements[invalid[0][0]]?.focus();
      form.classList.remove("is-shaking");
      void form.offsetWidth; // restart the animation
      form.classList.add("is-shaking");
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    await onValid(data, form);
  });
}

/** Clear all validation state (used by "start over" actions). */
export function resetForm(form) {
  form.reset();
  form.querySelectorAll("[aria-invalid]").forEach((input) => setFieldError(input, ""));
}

/** Toggle a submit button's loading state. */
export function setLoading(button, loading) {
  if (!button) return;
  button.classList.toggle("is-loading", loading);
  button.disabled = loading;
  button.setAttribute("aria-busy", String(loading));
}
