import Link from "next/link";
import { HoldingPage } from "@/components/holding-page";
import { ChartHero, Section, textLink } from "@/components/sections";
import { SiteFrame } from "@/components/site-frame";
import { notFound, routes } from "@/content/site";
import { isHolding } from "@/lib/site-mode";

// Any address the build does not know. In holding mode that is the holding page too.
export default function NotFound() {
  if (isHolding()) return <HoldingPage />;

  return (
    <SiteFrame>
      <ChartHero label={notFound.label} heading={notFound.title} />
      <Section>
        <p>{notFound.body}</p>
        <p className="mt-4">
          <Link href={routes.home.path} className={textLink}>
            {notFound.home}
          </Link>
        </p>
      </Section>
    </SiteFrame>
  );
}
