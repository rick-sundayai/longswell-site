import type { Metadata } from "next";
import { holding, site } from "@/content/site";
import { isHolding } from "./site-mode";

type PageMeta = { title: string; description: string };

const holdingImage = { url: "/share/holding.png", width: 1200, height: 630, alt: holding.shareImageAlt };

/** What every address carries in holding mode: the holding page's own details. */
export function holdingMetadata(): Metadata {
  return {
    title: site.name,
    description: holding.sentence,
    openGraph: {
      type: "website",
      siteName: site.name,
      url: "/",
      title: site.name,
      description: holding.sentence,
      images: [holdingImage],
    },
    twitter: { card: "summary_large_image", images: [holdingImage] },
  };
}

/**
 * Metadata for one page of the full site: its own title, description and share
 * image (public/share/<key>.png, made by `pnpm share-images`). In holding mode
 * every page carries the holding page's details instead.
 */
export function pageMetadata(key: string, path: string, meta: PageMeta): Metadata {
  if (isHolding()) return holdingMetadata();
  const title = key === "home" ? `${site.name}: ${meta.title}` : `${meta.title} · ${site.name}`;
  const image = { url: `/share/${key}.png`, width: 1200, height: 630, alt: title };
  return {
    title: { absolute: title },
    description: meta.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      url: path,
      title,
      description: meta.description,
      images: [image],
    },
    twitter: { card: "summary_large_image", images: [image] },
  };
}
