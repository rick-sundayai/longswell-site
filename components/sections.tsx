import type { ReactNode } from "react";
import { ChartBackground } from "./chart-background";

export const monoText = "font-mono text-[12.5px] tracking-[0.03em] text-mist";
export const monoLabel = `${monoText} uppercase`;
export const sectionHeading =
  "mt-2.5 max-w-[22ch] font-display text-[clamp(28px,3.6vw,44px)] leading-[1.1] font-semibold tracking-[-0.02em] text-balance text-foam";
export const subHeading = "font-display text-[21px] leading-[1.3] font-semibold text-foam";
export const lede = "max-w-[46ch] text-xl leading-normal text-lede";
export const textLink = "text-foam underline decoration-mist underline-offset-4 hover:decoration-foam";

/**
 * The top section of a page, with the chart behind it. The chart sits behind this
 * section only, never behind long text.
 */
export function ChartHero({
  label,
  heading,
  big = false,
  children,
}: {
  label: string;
  heading: string;
  big?: boolean;
  children?: ReactNode;
}) {
  return (
    <section data-chart className="relative isolate overflow-hidden border-y border-line">
      <ChartBackground />
      <div className={`mx-auto max-w-[1120px] px-7 ${big ? "pt-16 pb-18 sm:pt-26 sm:pb-28" : "pt-14 pb-16 sm:pt-20 sm:pb-22"}`}>
        <p className={monoLabel}>{label}</p>
        <h1
          className={
            big
              ? "mt-6 max-w-[11ch] font-display text-[clamp(44px,7.6vw,108px)] leading-[0.98] font-bold tracking-[-0.035em] text-balance text-foam"
              : "mt-5 max-w-[18ch] font-display text-[clamp(36px,5.4vw,72px)] leading-[1.02] font-bold tracking-[-0.03em] text-balance text-foam"
          }
        >
          {heading}
        </h1>
        {children}
      </div>
    </section>
  );
}

/** A page section: small mono label, a heading, then its content. */
export function Section({
  label,
  heading,
  children,
  ...rest
}: {
  label?: string;
  heading?: string;
  children: ReactNode;
} & Record<`data-${string}`, string | boolean>) {
  return (
    <section className="border-b border-line" {...rest}>
      <div className="mx-auto max-w-[1120px] px-7 py-16 sm:py-22">
        {label && <p className={monoLabel}>{label}</p>}
        {heading && <h2 className={sectionHeading}>{heading}</h2>}
        {children}
      </div>
    </section>
  );
}
