import { ChartHero, Section, lede, sectionHeading, subHeading } from "@/components/sections";
import { routes } from "@/content/site";
import { caseStudy, work } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";
import { isHolding } from "@/lib/site-mode";

export function generateMetadata() {
  return pageMetadata("work", routes.work.path, work.meta);
}

// Result numbers and the quote are optional: with none in content, their sections
// are left out entirely rather than shown empty.
export default function Work() {
  // In holding mode render nothing: the layout shows the holding page, and the
  // unlaunched copy must not reach the page source or the .txt data files either.
  if (isHolding()) return null;

  const story = [
    { key: "problem", heading: work.headings.problem, body: caseStudy.problem },
    { key: "built", heading: work.headings.built, body: caseStudy.built },
    { key: "dailyUse", heading: work.headings.dailyUse, body: caseStudy.dailyUse },
  ];

  return (
    <>
      <ChartHero label={work.hero.label} heading={work.hero.heading}>
        <p className={`mt-6 ${lede}`}>
          {caseStudy.tools}, for {caseStudy.client}. {caseStudy.summary}
        </p>
      </ChartHero>

      <Section heading={work.headings.relationship}>
        <p className="mt-5 max-w-[60ch] text-lg">{caseStudy.relationship}</p>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-11 md:grid-cols-3">
          {story.map((part) => (
            <div key={part.key}>
              <h2 className={subHeading}>{part.heading}</h2>
              <p className="mt-2">{part.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {caseStudy.results && caseStudy.results.length > 0 && (
        <Section heading={work.headings.results}>
          <dl data-results className="mt-11 grid grid-cols-2 gap-10 md:grid-cols-4">
            {caseStudy.results.map((result) => (
              <div key={result.label} className="flex flex-col-reverse gap-2">
                <dt>{result.label}</dt>
                <dd className="font-mono text-[40px] leading-none font-medium text-foam tabular-nums">{result.figure}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      {caseStudy.quote && (
        <section className="border-b border-line">
          <div className="mx-auto max-w-[1120px] px-7 py-16 sm:py-22">
            <h2 className={`${sectionHeading} mt-0`}>{work.headings.quote}</h2>
            <figure className="mt-9 max-w-[52ch]">
              <blockquote className="font-display text-[clamp(22px,2.6vw,30px)] leading-[1.3] text-foam">
                <p>{caseStudy.quote.text}</p>
              </blockquote>
              <figcaption className="mt-4">
                {caseStudy.quote.name}, {caseStudy.quote.role}, {caseStudy.client}
              </figcaption>
            </figure>
          </div>
        </section>
      )}
    </>
  );
}
