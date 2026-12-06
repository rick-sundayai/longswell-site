// Site-wide facts and copy. Pages and components hold no copy of their own.

export const site = {
  name: "Long Swell Partners",
  url: "https://longswellpartners.com",
  /** The public address on every page. Rick's own address is never printed. */
  email: "hello@longswellpartners.com",
  coordinates: "26.46°N 80.07°W · Delray Beach, Florida",
  promise: "Your AI partners for the long ride.",
} as const;

/** The one-screen page shown on every address until launch (spec section 8). */
export const holding = {
  /** Neutral on purpose: it must hold whatever the positioning decision turns out to be. */
  sentence:
    "Long Swell Partners helps small and mid-sized businesses find where AI can take work off their team's hands.",
  opening: "Opening January 2027",
  shareImageAlt: "Long Swell Partners. Your AI partners for the long ride. Opening January 2027.",
} as const;

export const notFound = {
  title: "Page not found",
  body: "There is nothing at this address.",
  home: "Go to the home page",
} as const;
