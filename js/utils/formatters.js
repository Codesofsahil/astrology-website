const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" });
const shortDateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" });
const currencyFmt = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

/** "2025-03-14" → "14 March 2025" */
export function formatDate(value) {
  const date = value instanceof Date ? value : new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? "" : dateFmt.format(date);
}

/** Date → "14 Mar" */
export const formatShortDate = (date) => shortDateFmt.format(date);

/** "14:05" → "2:05 PM" */
export function formatTime(value) {
  const [h, m] = String(value).split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return "";
  const suffix = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** 30 → "₹30" */
export const formatCurrency = (amount) => currencyFmt.format(amount);

/** ["Hindi","English","Tamil"] → "Hindi, English & Tamil" */
export function formatList(items) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} & ${items.at(-1)}`;
}

/** "Ravi Kumar" → "RK" */
export const initials = (name) =>
  String(name)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
