/**
 * The one place that reads the SITE_MODE setting. Nothing else may read it.
 *
 * holding: every address shows the holding page (Production until launch).
 * live:    the full site (previews always; Production from 4 January 2027).
 *
 * Unset means holding, so a missing setting can never publish the full site.
 * Any other value fails the build rather than guessing.
 */
export type SiteMode = "holding" | "live";

export function siteMode(): SiteMode {
  const value = process.env.SITE_MODE?.trim();
  if (value === undefined || value === "") return "holding";
  if (value === "holding" || value === "live") return value;
  throw new Error(`SITE_MODE must be "holding" or "live", not "${value}".`);
}

export function isHolding(): boolean {
  return siteMode() === "holding";
}
