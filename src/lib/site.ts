/**
 * Single source of truth for company-level details.
 * Anything left empty is hidden from the UI automatically.
 * Set the optional values through environment variables (see .env.example).
 */
export const site = {
  name: "Revoq Technologies",
  shortName: "Revoq",
  tagline: "Technology That Works. Digital Growth That Matters.",
  offer: "Custom software, smarter websites and measurable growth for GCC businesses.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  instagram: "https://www.instagram.com/revoq_technologies/",
  instagramHandle: "@revoq_technologies",
  /** Digits only, with country code. Override with NEXT_PUBLIC_WHATSAPP. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "919947400278",
  /** Human-readable version of the WhatsApp / phone number. */
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "+91 99474 00278",
  /** Optional: e.g. hello@yourdomain.com */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "info@revoqtechnologies.com",
} as const;

export const languages = ["en", "ar"] as const;

export const serviceSlugs = [
  "custom-websites",
  "dynamic-websites",
  "ecommerce-websites",
  "corporate-websites",
  "landing-pages",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];
