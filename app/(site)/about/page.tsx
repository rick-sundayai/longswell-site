import { ChartHero, Section, lede, monoLabel, subHeading } from "@/components/sections";
import { about, bench, rick } from "@/content/about";
import { routes } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { isHolding } from "@/lib/site-mode";

export function generateMetadata() {
  return pageMetadata("about", routes.about.path, about.meta);
}

export default function About() {
  // In holding mode render nothing: the layout shows the holding page, and the
  // unlaunched copy must not reach the page source or the .txt data files either.
  if (isHolding()) return null;

  return (
    <>
      <ChartHero label={about.hero.label} heading={about.hero.heading}>
        <p className={`mt-6 ${lede}`}>{about.hero.lede}</p>
      </ChartHero>

      <Section label={about.founder.label}>
        <h2 className={`${subHeading} mt-4 text-[28px]`}>{rick.name}</h2>
        <p className={`mt-1 ${monoLabel}`}>{rick.role}</p>
        <p className="mt-4 max-w-[56ch]">{rick.line}</p>
      </Section>

      <Section label={about.bench.label} heading={about.bench.heading}>
        <ul className="mt-9 max-w-[60ch] list-disc space-y-3 pl-5">
          {about.bench.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className={`mt-10 ${monoLabel}`}>{about.bench.membersLabel}</p>
        <ul className="mt-3 space-y-1">
          {bench.map((member) => (
            <li key={member.name} data-bench-member className="text-foam">
              {member.name}, {member.company}
            </li>
          ))}
        </ul>
      </Section>

      <Section label={about.name.label} heading={about.name.heading}>
        <p className="mt-5 max-w-[60ch]">{about.name.body}</p>
      </Section>
    </>
  );
}
