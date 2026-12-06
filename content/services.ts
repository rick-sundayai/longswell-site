import { draft } from "./draft";
import { creditPilotLine, creditRule, offerNames, pilotStepLines, priceLines } from "./offers";

// Services and pricing copy. Terms and prices come from the spec (section 5);
// wording the spec does not give is draft until Rick approves it.

export type OfferBlock = {
  id: string;
  name: string;
  price: string;
  priceDetail?: readonly string[];
  forWho: string;
  whatHappens: string;
  whatYouGet: string;
  howLong: string;
  notIncluded: string;
};

export const services = {
  meta: {
    title: "Services and pricing",
    description: draft(
      "Every Long Swell offer in full: what happens, what you keep, how long it takes and what it costs.",
    ),
  },
  hero: {
    label: "Services and pricing",
    heading: draft("Every offer, every price."),
    lede: draft("Read what each step involves and what you keep, then work out your own price before we talk."),
  },
  labels: {
    forWho: "Who it is for",
    whatHappens: "What happens",
    whatYouGet: "What you get",
    howLong: "How long",
    price: "Price",
    notIncluded: "Not included",
  },
  offers: [
    {
      id: "assessment",
      name: offerNames.assessment,
      price: priceLines.assessment,
      forWho: draft("Owners who think AI could help but are not sure where, or whether it is worth it yet."),
      whatHappens: draft(
        "We talk with the people who do the work, map your main processes, and score each one on where AI will pay off and where it will not.",
      ),
      whatYouGet: "The full Work Map of your main processes and a phased AI Roadmap. Both are yours to keep.",
      howLong: "2 to 3 weeks.",
      notIncluded: draft("Building anything. The Assessment tells you what to build and in what order."),
    },
    {
      id: "pilot",
      name: offerNames.pilot,
      price: priceLines.pilot,
      priceDetail: [
        ...pilotStepLines,
        "More than three systems is a project from a roadmap, not a Pilot.",
      ],
      forWho: draft("Owners who already know the one workflow they want taken off their team's hands."),
      whatHappens:
        "One workflow, built in 3 weeks, with 1 revision round, then 30 days of fixes after handover. The price steps with the number of systems the workflow connects to.",
      whatYouGet: "The working workflow, running in your accounts, a Work Map of that one workflow, and a Next Steps page showing what else we saw.",
      howLong: "3 weeks, then 30 days of fixes.",
      notIncluded: draft("Mapping the rest of your team. That is Assessment work."),
    },
    {
      id: "projects",
      name: offerNames.projects,
      price: priceLines.projects,
      forWho: draft("Clients with an AI Roadmap who want the next phase built."),
      whatHappens: "Each project is scoped one at a time, from what the Assessment found.",
      whatYouGet: draft("The tools in that phase, built and handed over, running in your accounts."),
      howLong: draft("Set in each project's scope."),
      notIncluded: draft("Anything outside the agreed scope. The next phase is a new decision, and yours to make."),
    },
    {
      id: "care-plan",
      name: `${offerNames.carePlan} (optional)`,
      price: priceLines.carePlan,
      forWho: draft("Clients who want someone watching what we built after handover."),
      whatHappens: "Monitoring and fixes after handover.",
      whatYouGet: draft("Problems caught and fixed, without you having to chase anyone."),
      howLong: "Month to month. Cancel any time.",
      notIncluded: draft("New features. Those are a Pilot or a project."),
    },
  ] satisfies OfferBlock[],
  credit: {
    label: "The credit rule",
    rule: creditRule,
    pilotLine: creditPilotLine,
  },
  assessmentCourse: {
    label: "The Assessment, week by week",
    heading: draft("What the two to three weeks look like."),
    stops: [
      { name: draft("Talk"), body: draft("We sit with the people who do the work and learn how it really gets done.") },
      { name: draft("Map"), body: draft("We draw your Work Map: how work flows through your team, step by step.") },
      { name: draft("Score"), body: draft("We score each process on where AI will pay off, and where it will not yet.") },
      { name: draft("Hand over"), body: draft("You get the Work Map and your AI Roadmap, and we walk you through both.") },
    ],
  },
  questions: {
    label: "Questions",
    heading: "What owners usually ask.",
    items: [
      {
        q: "What if AI isn't right for us?",
        a: draft("Then the Assessment says so plainly, and you keep the Work Map anyway. Sometimes the answer is not yet."),
      },
      {
        q: "Who owns what you build?",
        a: draft("You do. It runs in your accounts, with your logins, from day one. If we part ways, nothing stops working."),
      },
      {
        q: "Do we have to start with an Assessment?",
        a: draft("No. If you already know the one workflow you want, start with a Pilot."),
      },
      {
        q: "How do I work out the price of a Pilot?",
        a: draft(
          `Count the systems the workflow connects to. One, two or three systems sets the price. More than three is a project from a roadmap.`,
        ),
      },
      {
        q: "Is there a retainer?",
        a: draft(`No. The Care Plan is optional and month to month, from ${priceLines.carePlan.replace("from ", "")}.`),
      },
      {
        q: "Who will we work with?",
        a: draft("Rick, from first call to handover. When a project needs a skill he does not cover, he brings in a vetted specialist from the Bench and stays your single contact."),
      },
    ],
  },
} as const;
