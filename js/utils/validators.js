/**
 * Field validators. Each returns an error message string, or "" when valid.
 */

export const required = (label) => (value) => (String(value ?? "").trim() ? "" : `Please enter ${label}.`);

export function personName(value) {
  const v = String(value ?? "").trim();
  if (!v) return "Please enter a name.";
  if (v.length < 2) return "Name should be at least 2 characters.";
  if (!/^[\p{L}\p{M}.'\s-]+$/u.test(v)) return "Please use letters only.";
  return "";
}

export function pastDate(value) {
  if (!value) return "Please choose a date of birth.";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "Please enter a valid date.";
  if (date > new Date()) return "Date of birth cannot be in the future.";
  if (date.getFullYear() < 1900) return "Please choose a date after 1900.";
  return "";
}

export function time(value) {
  if (!value) return "Please enter the time of birth (approximate is fine).";
  return /^([01]\d|2[0-3]):[0-5]\d/.test(value) ? "" : "Please enter a valid time.";
}

export function place(value) {
  const v = String(value ?? "").trim();
  if (!v) return "Please enter the place of birth.";
  if (v.length < 2) return "Please enter a city or town.";
  return "";
}

export function email(value) {
  const v = String(value ?? "").trim();
  if (!v) return "Please enter your email address.";
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Please enter a valid email address.";
}

export function phone(value) {
  const v = String(value ?? "").replace(/[\s()-]/g, "");
  if (!v) return ""; // optional
  return /^\+?\d{10,13}$/.test(v) ? "" : "Please enter a valid phone number.";
}

export function message(value) {
  const v = String(value ?? "").trim();
  if (!v) return "Please write a short message.";
  return v.length < 10 ? "Message should be at least 10 characters." : "";
}

export function futureDate(value) {
  if (!value) return "Please choose a preferred date.";
  const date = new Date(`${value}T23:59:59`);
  return date < new Date() ? "Please choose today or a later date." : "";
}

export const optional = () => "";
