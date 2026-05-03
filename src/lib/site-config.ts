/**
 * Public site URL (no trailing slash). Override in preview/staging with
 * `NEXT_PUBLIC_SITE_URL` in your host’s env (e.g. Vercel).
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://hioctane.online";

/**
 * Full scheduling URL (Calendly event, HubSpot meeting, etc.).
 * Used for CTAs and inline Calendly embed (`data-url`).
 * Example: `https://calendly.com/your-handle` or `https://calendly.com/your-handle/30min`
 * Override in env: `NEXT_PUBLIC_BOOKING_URL`.
 */
export const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL ?? "https://calendly.com/hioctane";

/** Optional: embed URL only when it must differ from `BOOKING_URL`. */
export const CALENDLY_EMBED_URL =
  process.env.NEXT_PUBLIC_CALENDLY_EMBED_URL ?? BOOKING_URL;

/** For privacy requests and legal notices. Override with `NEXT_PUBLIC_LEGAL_CONTACT_EMAIL`. */
export const LEGAL_CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_LEGAL_CONTACT_EMAIL ?? "privacy@hioctane.online";

/** Shown on legal pages; update when you materially change policies. */
export const LEGAL_LAST_UPDATED = "May 3, 2026";
