export function formatPrice(cents?: number | null) {
  if (cents == null) return "Price on request";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(
    cents / 100
  );
}

export function formatAge(birthDate?: Date | null) {
  if (!birthDate) return "Age on request";
  const months =
    (new Date().getFullYear() - birthDate.getFullYear()) * 12 +
    (new Date().getMonth() - birthDate.getMonth());
  if (months < 1) return "Newborn";
  if (months < 12) return `${months} mo`;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  return rem === 0 ? `${years} yr` : `${years} yr ${rem} mo`;
}

export function formatDate(date?: Date | null) {
  if (!date) return "Date to be announced";
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(date);
}

/** "2 years 2 months", for running text where "2 yr 2 mo" reads as shorthand. */
export function formatAgeLong(birthDate?: Date | null) {
  if (!birthDate) return "age on request";
  const months =
    (new Date().getFullYear() - birthDate.getFullYear()) * 12 +
    (new Date().getMonth() - birthDate.getMonth());
  if (months < 1) return "newborn";
  const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
  if (months < 12) return plural(months, "month");
  const years = Math.floor(months / 12);
  const rem = months % 12;
  return rem === 0 ? plural(years, "year") : `${plural(years, "year")} ${plural(rem, "month")}`;
}

/** Turns values typed in capitals in the admin ("BULLY", "GIZMO") into "Bully", "Gizmo". */
export function tidyCase(value?: string | null) {
  if (!value) return "";
  if (value !== value.toUpperCase()) return value;
  return value.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (_, sep, ch) => sep + ch.toUpperCase());
}

/** Uploads without alt text were saved with the file hash as alt; fall back to a description. */
export function altOr(alt: string | null | undefined, fallback: string) {
  return !alt || /^[0-9a-f]{16,}$/i.test(alt.trim()) ? fallback : alt;
}
