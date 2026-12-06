import { completeCaseStudyFixture } from "@/lib/content-fixture";
import { draft } from "./draft";

// The TTI case study: Rick's track record from before Long Swell existed, not a
// Long Swell client engagement. Every word about TTI and Jaerene waits on her
// written approval (spec section 13), so it is draft until she signs off.
// Result numbers and the quote are optional: add them only when Rick can stand
// behind them and Jaerene has approved them. Never invent either.

export type Result = { figure: string; label: string };
export type Quote = { text: string; name: string; role: string };

export type CaseStudy = {
  client: string;
  tools: string;
  summary: string;
  /** In this order: employee, then outside consultant before Long Swell with Jaerene, then the Bench. */
  relationship: string;
  problem: string;
  built: string;
  dailyUse: string;
  results?: readonly Result[];
  quote?: Quote;
};

const tti: CaseStudy = {
  client: "TTI",
  tools: "SalesPro and RecruiterPro",
  summary: "A sales CRM and a recruiting tool that TTI's team works in every day.",
  relationship: draft(
    "Rick once worked at TTI as an employee. Later, as an outside consultant and before Long Swell existed, he built SalesPro and RecruiterPro for TTI together with Jaerene, who owns TTI. Jaerene is now on the Long Swell Bench. This is Rick's track record, not a Long Swell client project.",
  ),
  problem: draft("What TTI's sales and recruiting teams were struggling with before the tools existed, in Jaerene's words."),
  built: draft(
    "SalesPro, a sales CRM, and RecruiterPro, a recruiting tool, built around how TTI's team already worked.",
  ),
  dailyUse: draft("How TTI's team uses SalesPro and RecruiterPro on a normal working day."),
  // results: none yet. Add only numbers Rick can stand behind and Jaerene has approved.
  // quote: none yet. Add only Jaerene's own approved words.
};

export const caseStudy: CaseStudy = completeCaseStudyFixture(tti);

export const work = {
  meta: {
    title: "Work: SalesPro and RecruiterPro for TTI",
    description: draft("How Rick built SalesPro and RecruiterPro for TTI, and how TTI's team uses them every day."),
  },
  hero: {
    label: "Work",
    heading: "Built, and in daily use.",
  },
  headings: {
    relationship: "Who built this, and when",
    problem: "The problem",
    built: "What was built",
    dailyUse: "How it is used every day",
    results: "Results",
    quote: "In her words",
  },
} as const;
