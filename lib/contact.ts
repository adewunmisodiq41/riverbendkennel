/**
 * The kennel's public contact details, shown in the footer and on /contact.
 * Anything left as null is hidden, so the site never shows a placeholder.
 * Fill these in with the real details.
 */
export const CONTACT: {
  phone: string | null; // as displayed, e.g. "(214) 555-0199"
  phoneHref: string | null; // e.g. "tel:+12145550199"
  email: string | null;
  area: string | null; // e.g. "Fort Worth, Texas" — town or area only, not a street address
  instagram: string | null; // full URL
  facebook: string | null; // full URL
} = {
  phone: null,
  phoneHref: null,
  email: null,
  area: null,
  instagram: null,
  facebook: null
};
