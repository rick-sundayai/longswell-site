import type { Metadata } from "next";
import type { ReactNode } from "react";
import { holding, site } from "@/content/site";
import { isHolding } from "@/lib/site-mode";
import { bricolage, figtree, plexMono } from "./fonts";
import "./globals.css";

// Holding mode carries the holding page's description and share image. Live mode
// must never show them ("Opening January 2027"); its pages bring their own (ticket #10).
export function generateMetadata(): Metadata {
  const base: Metadata = { metadataBase: new URL(site.url), title: site.name };
  if (!isHolding()) return base;

  const image = { url: "/share/holding.png", width: 1200, height: 630, alt: holding.shareImageAlt };
  return {
    ...base,
    description: holding.sentence,
    openGraph: { type: "website", siteName: site.name, url: "/", title: site.name, description: holding.sentence, images: [image] },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${figtree.variable} ${plexMono.variable}`}>
      <body className="min-h-dvh bg-deep font-sans text-base/relaxed text-soft antialiased">{children}</body>
    </html>
  );
}
