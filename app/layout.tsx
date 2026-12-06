import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { holdingMetadata } from "@/lib/metadata";
import { isHolding } from "@/lib/site-mode";
import { bricolage, figtree, plexMono } from "./fonts";
import "./globals.css";

// Holding mode carries the holding page's details on every address. In live mode
// each page brings its own title, description and share image (lib/metadata.ts),
// and none of the holding page's ("Opening January 2027") reaches it.
export function generateMetadata(): Metadata {
  const base: Metadata = isHolding() ? holdingMetadata() : { title: site.name };
  // Vercel already sends `X-Robots-Tag: noindex` on previews; this says it in the page too.
  const preview = process.env.VERCEL_ENV === "preview";
  return {
    metadataBase: new URL(site.url),
    ...base,
    ...(preview && { robots: { index: false, follow: false } }),
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${figtree.variable} ${plexMono.variable}`}>
      <body className="min-h-dvh bg-deep font-sans text-base/relaxed text-soft antialiased">
        {children}
        {/* Visit counts with no cookies, so no cookie banner. */}
        <Analytics />
      </body>
    </html>
  );
}
