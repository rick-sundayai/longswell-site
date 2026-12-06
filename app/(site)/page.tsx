import Link from "next/link";
import { Course } from "@/components/course";
import { MainButton } from "@/components/main-button";
import { ChartHero, Section, lede, monoText, subHeading, textLink } from "@/components/sections";
import { home } from "@/content/home";
import { routes, site } from "@/content/site";
import { caseStudy } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";
import { isHolding } from "@/lib/site-mode";

export function generateMetadata() {
  return pageMetadata("home", routes.home.path, home.meta);
}

export default function Home() {
  // In holding mode render nothing: the layout shows the holding page, and the
  // unlaunched copy must not reach the page source or the .txt data files either.
  if (isHolding()) return null;

  return (
    <>
      <ChartHero label={home.hero.label} heading={site.promise} big>
        <p className={`mt-7 ${lede}`}>{home.hero.lede}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
          <MainButton />
          <span className={monoText}>{site.besideButton}</span>
        </div>
      </ChartHero>

      <Section label={home.course.label} heading={home.course.heading}>
        <Course stops={home.course.stops} />
        <p className="mt-12">
          <Link href={routes.services.path} className={textLink}>
            {home.course.more}
          </Link>
        </p>
      </Section>

      <Section label={home.howWeWork.label} heading={home.howWeWork.heading}>
        <div className="mt-11 grid grid-cols-1 gap-11 md:grid-cols-3">
          {home.howWeWork.points.map((point) => (
            <div key={point.title}>
              <h3 className={subHeading}>{point.title}</h3>
              <p className="mt-2">{point.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section label={home.work.label} heading={home.work.heading}>
        <div className="mt-11 max-w-[56ch]">
          <h3 className={subHeading}>
            {caseStudy.tools}, for {caseStudy.client}
          </h3>
          <p className="mt-2">{caseStudy.summary}</p>
          <p className="mt-5">
            <Link href={routes.work.path} className={textLink}>
              {home.work.more}
            </Link>
          </p>
        </div>
      </Section>

      <Section data-closing heading={home.closing.heading}>
        <p className="mt-5 max-w-[56ch]">{home.closing.body}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
          <MainButton />
          <span className={monoText}>{site.besideButton}</span>
        </div>
      </Section>
    </>
  );
}
