// Site-wide facts and copy. Pages and components hold no copy of their own.

export const site = {
  name: "Long Swell Partners",
  url: "https://longswellpartners.com",
  /** The public address on every page. Rick's own address is never printed. */
  email: "hello@longswellpartners.com",
  coordinates: "26.46°N 80.07°W · Delray Beach, Florida",
  address: "Delray Beach, Florida",
  promise: "Your AI partners for the long ride.",
  /** The one label of the main button, site-wide. It always leads to the Book a call page. */
  button: "Book a free intro call",
  besideButton: "20 to 30 minutes · with Rick · no pitch",
  ownershipLine: "You own everything we build, and you decide what comes next.",
  skipLink: "Skip to content",
  menuLabel: "Main",
} as const;

/** Routes and their menu labels. Plain names only; nautical words are never menu labels. */
export const routes = {
  home: { path: "/", label: "Home" },
  services: { path: "/services", label: "Services and pricing" },
  work: { path: "/work", label: "Work" },
  about: { path: "/about", label: "About" },
  book: { path: "/book", label: "Book a call" },
} as const;

export const menu = [routes.services, routes.work, routes.about] as const;

/** The one-screen page shown on every address until launch (spec section 8). */
export const holding = {
  /** Neutral on purpose: it must hold whatever the positioning decision turns out to be. */
  sentence:
    "Long Swell Partners helps small and mid-sized businesses find where AI can take work off their team's hands.",
  opening: "Opening January 2027",
  shareImageAlt: "Long Swell Partners. Your AI partners for the long ride. Opening January 2027.",
} as const;

export const notFound = {
  label: "404",
  title: "Page not found",
  body: "There is nothing at this address.",
  home: "Go to the home page",
} as const;
