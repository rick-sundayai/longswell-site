/**
 * The one place that reads BOOKING_URL: the public booking page of the appointment
 * schedule (Google Calendar today; Cal.com is the fallback). Read at build time.
 * Swapping the calendar tool is a settings change plus a redeploy, not a page edit.
 * Empty or unset means "no calendar yet": the Book a call page shows the email instead.
 */
export function bookingUrl(): string | undefined {
  const value = process.env.BOOKING_URL?.trim();
  if (!value) return undefined;
  const url = new URL(value);
  if (url.protocol !== "https:") throw new Error(`BOOKING_URL must be an https address, not "${value}".`);
  return url.toString();
}

/** The address to embed. Google appointment schedules embed with `gv=true`. */
export function bookingEmbedUrl(url: string): string {
  const embed = new URL(url);
  if (embed.hostname === "calendar.google.com") embed.searchParams.set("gv", "true");
  return embed.toString();
}
