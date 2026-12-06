import { Course } from "@/components/course";
import { ChartHero, Section, lede, monoLabel, sectionHeading } from "@/components/sections";
import { services } from "@/content/services";
import { routes } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { isHolding } from "@/lib/site-mode";

export function generateMetadata() {
  return pageMetadata("services", routes.services.path, services.meta);
}

const fields = ["forWho", "whatHappens", "whatYouGet", "howLong", "notIncluded"] as const;

export default function Services() {
  // In holding mode render nothing: the layout shows the holding page, and the
  // unlaunched copy must not reach the page source or the .txt data files either.
  if (isHolding()) return null;

  return (
    <>
      <ChartHero label={services.hero.label} heading={services.hero.heading}>
        <p className={`mt-6 ${lede}`}>{services.hero.lede}</p>
      </ChartHero>

      {services.offers.map((offer) => (
        <section key={offer.id} data-offer={offer.id} className="border-b border-line">
          <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-x-16 gap-y-8 px-7 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div>
              <h2 className={`${sectionHeading} mt-0`}>{offer.name}</h2>
              <p className={`mt-4 ${monoLabel}`}>{services.labels.price}</p>
              <p data-price className="mt-1 font-mono text-[19px] font-medium text-foam tabular-nums">
                {offer.price}
              </p>
              {"priceDetail" in offer && offer.priceDetail && (
                <ul className="mt-3 space-y-1 font-mono text-[14px] text-soft tabular-nums">
                  {offer.priceDetail.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
            <dl className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-[12rem_minmax(0,1fr)]">
              {fields.map((field) => (
                <div key={field} className="contents">
                  <dt className={monoLabel}>{services.labels[field]}</dt>
                  <dd>{offer[field]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ))}

      <Section label={services.credit.label}>
        <p className="mt-4 max-w-[60ch] text-xl leading-normal text-lede">{services.credit.rule}</p>
        <p className="mt-3 max-w-[60ch]">{services.credit.pilotLine}</p>
      </Section>

      <Section label={services.assessmentCourse.label} heading={services.assessmentCourse.heading}>
        <Course stops={services.assessmentCourse.stops} />
      </Section>

      <Section label={services.questions.label} heading={services.questions.heading}>
        <dl data-questions className="mt-11 grid grid-cols-1 gap-x-12 gap-y-9 md:grid-cols-2">
          {services.questions.items.map((item) => (
            <div key={item.q}>
              <dt className="font-display text-[21px] leading-[1.3] font-semibold text-foam">{item.q}</dt>
              <dd className="mt-2">{item.a}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
