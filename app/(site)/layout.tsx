import type { ReactNode } from "react";
import { HoldingPage } from "@/components/holding-page";
import { SiteFrame } from "@/components/site-frame";
import { isHolding } from "@/lib/site-mode";

// Every page of the full site lives in this group. In holding mode none of them is
// reachable: each address renders the holding page instead, whatever the page is.
// Next.js still renders the page beside its layout, so each page also returns null
// in holding mode; otherwise its copy would ship in the page data.
export default function SiteLayout({ children }: { children: ReactNode }) {
  if (isHolding()) return <HoldingPage />;
  return <SiteFrame>{children}</SiteFrame>;
}
