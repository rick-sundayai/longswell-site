import { draft } from "./draft";

// People and the About page. People are described as they stand today (CONTEXT.md):
// Jaerene is a Bench member, name and company only; never a partner or co-founder,
// and no planned future role appears anywhere.

export type Person = { name: string; role: string; line: string };
export type BenchMember = { name: string; company: string };

export const rick: Person = {
  name: "Rick Love",
  role: "Founder",
  /** One line on his current role. Never name or describe his employer or the tools built there. */
  line: draft("One line on Rick's current role, for Rick to write. It must not name or describe his employer's tools."),
};

export const bench: readonly BenchMember[] = [{ name: "Jaerene", company: "TTI" }];

export const about = {
  meta: {
    title: "About",
    description: draft("Who is behind Long Swell Partners, how the Bench works, and why the firm is called Long Swell."),
  },
  hero: {
    label: "About",
    heading: draft("A small firm, on purpose."),
    lede: draft("Placeholder until the positioning decision: what Long Swell is, and the work it turns down."),
  },
  founder: {
    label: draft("Who you'll talk to"),
  },
  bench: {
    label: "The Bench",
    heading: "How the Bench works",
    points: [
      "When a project needs a skill Rick does not cover, he brings in someone from the Bench: independent specialists he knows and has vetted.",
      "Bench members are contractors. They are not employees or owners of Long Swell.",
      "Rick stays your single contact and is responsible for the work, whoever helps build it.",
    ],
    membersLabel: "On the Bench today",
  },
  name: {
    label: "The name",
    heading: "Why Long Swell",
    body: draft(
      "A swell is the long, steady wave that travels far beyond the storm that made it. That is the kind of work we want to do: steady, unhurried, and still paying off long after we hand it over.",
    ),
  },
} as const;
