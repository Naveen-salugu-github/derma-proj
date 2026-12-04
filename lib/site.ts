/**
 * Shop settings. Rename the store here — the rest of the site follows.
 * Set preview to false once the real catalogue is in and you want the
 * preview bar removed. Search engines stay blocked while preview is true.
 */
export const site = {
  name: "Solenne",
  tagline: "Skin & hair",
  description:
    "A calm shop for skin and hair concerns, from breakouts, pigmentation, and eczema-prone skin to hair fall, dandruff, and a sensitive scalp.",
  preview: true,
  email: "",
  freeShippingOver: 1499,
  shippingFee: 79,
};

export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (explicit) return explicit;
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (production) return `https://${production}`;
  const vercel = process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}
