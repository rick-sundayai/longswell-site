import type { CaseStudy } from "@/content/work";
import { FIXTURE_MARKER, completeCaseStudy } from "@/tests/fixtures/case-study";

/**
 * Test-only switch, so the browser suite can check the Work page both without and
 * with result numbers and a quote. With CONTENT_FIXTURE=complete the case study gets
 * fixture numbers and a quote, every one marked "[Fixture]". The build guard fails any
 * build containing that marker unless CONTENT_FIXTURE is set, so a fixture can never
 * reach a deployed site. Never set CONTENT_FIXTURE in Vercel.
 */
export function completeCaseStudyFixture(study: CaseStudy): CaseStudy {
  if (process.env.CONTENT_FIXTURE !== "complete") return study;
  return { ...study, ...completeCaseStudy };
}

export { FIXTURE_MARKER };
