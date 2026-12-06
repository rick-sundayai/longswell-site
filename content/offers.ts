// Offers and prices. Every price on the site is written here once, and every page
// that shows a price reads it from here. A browser test fails if any page shows a
// dollar figure that is not one of `printedAmounts`.

const assessmentPrice = 2500;
/** Pilot price by number of connected systems: one, two, three. */
const pilotSteps = [4500, 6000, 7500] as const;
const carePlanFrom = 250;

/** Credit rule: the Assessment fee is credited in full toward a build of at least this much... */
const creditThreshold = 7500;
/** ...signed within this many days of the Assessment. */
const creditWindowDays = 60;

export function usd(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

export const prices = {
  assessment: assessmentPrice,
  pilotSteps,
  pilotFrom: pilotSteps[0],
  carePlanFrom,
  creditThreshold,
  creditWindowDays,
  /** A three-system Pilot after an Assessment, with the credit applied. */
  threeSystemPilotNet: pilotSteps[2] - assessmentPrice,
} as const;

/** Every dollar amount the site may print. */
export const printedAmounts: readonly number[] = [
  assessmentPrice,
  ...pilotSteps,
  carePlanFrom,
  creditThreshold,
  pilotSteps[2] - assessmentPrice,
];

/** The price line as printed on the course and the offer blocks. */
export const priceLines = {
  assessment: `${usd(assessmentPrice)} flat`,
  pilot: `from ${usd(pilotSteps[0])}`,
  projects: "Priced from findings",
  carePlan: `from ${usd(carePlanFrom)} / month`,
} as const;

/** The Pilot's price steps, printed on the pricing page so an owner can work out their own price. */
export const pilotStepLines = pilotSteps.map(
  (amount, i) => `${["One", "Two", "Three"][i]} connected system${i === 0 ? "" : "s"}: ${usd(amount)}`,
);

/** The credit rule, stated once. */
export const creditRule = `Your Assessment fee is credited in full toward any project of ${usd(creditThreshold)} or more signed within ${creditWindowDays} days. No credit on smaller builds.`;

/** The one line on which Pilots earn the credit. */
export const creditPilotLine = `A three-system Pilot at ${usd(pilotSteps[2])} earns the credit, so it costs ${usd(pilotSteps[2] - assessmentPrice)} net after an Assessment. One- and two-system Pilots do not.`;

export const offerNames = {
  assessment: "AI Readiness Assessment",
  pilot: "Pilot",
  projects: "Projects from your roadmap",
  carePlan: "Care Plan",
} as const;
