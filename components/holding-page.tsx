import { holding, site } from "@/content/site";
import { ChartBackground } from "./chart-background";

// One screen, shown on every address while the site is in holding mode.
// No prices, offer names, booking, form or invitation to start work: the firm
// does not trade until 1 January 2027. The email is a plain contact line.
export function HoldingPage() {
  return (
    <main>
      <section data-chart className="relative isolate flex min-h-dvh flex-col overflow-hidden">
        <ChartBackground />
        <header className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-7 py-6">
          <span className="font-display text-[17px] font-bold tracking-[0.14em] text-foam uppercase">{site.name}</span>
          <span className="font-mono text-[12.5px] tracking-[0.03em] text-mist">{site.coordinates}</span>
        </header>
        <div className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col justify-center px-7 pt-16 pb-24 sm:pt-24 sm:pb-28">
          <h1 className="max-w-[11ch] font-display text-[clamp(44px,7.6vw,108px)] leading-[0.98] font-bold tracking-[-0.035em] text-balance text-foam">
            {site.promise}
          </h1>
          <p className="mt-7 max-w-[46ch] text-xl leading-normal text-lede">{holding.sentence}</p>
          <p className="mt-10 font-mono text-[12.5px] tracking-[0.03em] text-mist uppercase">{holding.opening}</p>
          <p className="mt-3 text-lg">
            <a
              href={`mailto:${site.email}`}
              className="text-foam underline decoration-mist underline-offset-4 hover:decoration-foam"
            >
              {site.email}
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
