import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

// The public site may be indexed in both modes. Previews are kept out of search
// by Vercel, which sends `X-Robots-Tag: noindex` on every non-production deployment.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    host: site.url,
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
