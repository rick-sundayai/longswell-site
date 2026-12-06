import { draft } from "./draft";
import { offerNames, priceLines, prices, usd } from "./offers";

// Homepage copy. Approved copy comes from the 6 December handoff; anything else is draft.

export const home = {
  meta: {
    title: "AI partners for small and mid-sized businesses",
    description: draft(
      "Long Swell Partners finds where AI can take work off your team's hands. Every price is on the page, and you own everything we build.",
    ),
  },
  hero: {
    /** On trial since 6 December: waits on the positioning decision. Never use "operations" for the firm. */
    label: draft("AI for the day-to-day running of your business"),
    /** Waits on the positioning decision (spec section 13). */
    lede: draft(
      "We find the AI wins hiding in work you already do. We take soundings first, then chart a course you can follow at your own pace.",
    ),
  },
  course: {
    label: "The course",
    heading: "Two ways in. Every price on the page.",
    stops: [
      {
        name: offerNames.assessment,
        body: "We map your main processes and score where AI will pay off. You keep the full Work Map of how your team works, and your AI Roadmap, a phased plan you own.",
        price: priceLines.assessment,
      },
      {
        name: offerNames.pilot,
        body: "Already know what you need? One workflow, built and handed over. You keep a Work Map of that workflow and a Next Steps page showing what else we saw.",
        price: priceLines.pilot,
      },
      {
        name: offerNames.projects,
        body: `Scoped one at a time. Your assessment fee is credited in full toward any project of ${usd(prices.creditThreshold)} or more signed within ${prices.creditWindowDays} days.`,
        price: priceLines.projects,
      },
      {
        name: `${offerNames.carePlan}, if you want it`,
        body: "Monitoring and fixes after handover. Month to month. Cancel any time.",
        price: priceLines.carePlan,
      },
    ],
    more: "Every offer in full",
  },
  howWeWork: {
    label: "How we work",
    heading: "You own everything we build, and you decide what comes next.",
    points: [
      {
        title: "It runs in your accounts",
        body: "Tools, data and logins are yours from day one. If we part ways, nothing stops working.",
      },
      {
        title: "Sometimes the answer is not yet",
        body: "If AI isn't right for your business right now, the assessment will say so plainly.",
      },
      {
        title: "No required retainer",
        body: "Some clients come back for the next phase. Others take the tools and go. Both are fine.",
      },
    ],
  },
  work: {
    label: "Work",
    heading: "Built, and in daily use.",
    more: "Read the TTI story",
  },
  closing: {
    heading: draft("Start with a conversation."),
    body: draft(
      "Tell Rick what is taking up too much of your team's time. If AI can help, you'll leave the call knowing where to start. If it can't yet, you'll hear that too.",
    ),
  },
} as const;
