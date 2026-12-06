import { ChartHero, Section, lede, monoLabel, subHeading, textLink } from "@/components/sections";
import { book } from "@/content/book";
import { routes, site } from "@/content/site";
import { bookingEmbedUrl, bookingUrl } from "@/lib/booking";
import { pageMetadata } from "@/lib/metadata";
import { isHolding } from "@/lib/site-mode";

export function generateMetadata() {
  return pageMetadata("book", routes.book.path, book.meta);
}

export default function Book() {
  // In holding mode render nothing: the layout shows the holding page, and the
  // unlaunched copy must not reach the page source or the .txt data files either.
  if (isHolding()) return null;

  const url = bookingUrl();

  return (
    <>
      <ChartHero label={book.hero.label} heading={book.hero.heading}>
        <ul className={`mt-6 flex flex-wrap gap-x-3 gap-y-1 ${monoLabel}`}>
          {book.terms.map((term, i) => (
            <li key={term} className="flex gap-3">
              {i > 0 && <span aria-hidden="true">·</span>}
              <span>{term}</span>
            </li>
          ))}
        </ul>
        <p className={`mt-5 ${lede}`}>{book.promise}</p>
      </ChartHero>

      <Section>
        <p className="max-w-[60ch]">{book.intro}</p>
        {url ? (
          <>
            {/* The calendar cannot be restyled, so it sits in a framed light panel. */}
            <div data-calendar-panel className="mt-8 overflow-hidden rounded-lg border border-line bg-white p-2">
              <iframe
                data-calendar
                src={bookingEmbedUrl(url)}
                title={book.calendarTitle}
                loading="lazy"
                className="block h-[680px] w-full border-0"
              />
            </div>
            {/* Always shown under the calendar, so a visitor whose calendar does not load can still book. */}
            <div className="mt-6">
              <h2 className={subHeading}>{book.fallback.heading}</h2>
              <p className="mt-2">
                <a href={url} className={textLink}>
                  {book.fallback.direct}
                </a>
                {" · "}
                <a href={`mailto:${site.email}`} className={textLink}>
                  {site.email}
                </a>
              </p>
            </div>
          </>
        ) : (
          <p className="mt-6 max-w-[60ch] text-lg text-foam">
            {book.fallback.noCalendar}{" "}
            <a href={`mailto:${site.email}`} className={textLink}>
              {site.email}
            </a>
          </p>
        )}
      </Section>

      <Section heading={book.write.heading}>
        <p className="mt-4">
          {book.write.body}{" "}
          <a href={`mailto:${site.email}`} className={textLink}>
            {site.email}
          </a>
        </p>
      </Section>
    </>
  );
}
