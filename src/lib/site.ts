const DEFAULT_SITE_URL = "https://thenaturalfood.in";

/**
 * Returns the normalized canonical site URL from NEXT_PUBLIC_SITE_URL,
 * falling back to https://thenaturalfood.in when unset or invalid.
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_SITE_URL;

  try {
    const parsed = new URL(raw);
    return parsed.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export function getSiteUrlObject(): URL {
  return new URL(getSiteUrl());
}
