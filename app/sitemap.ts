import type { MetadataRoute } from "next";
import { routes, site } from "@/content/site";
import { isHolding } from "@/lib/site-mode";

export const dynamic = "force-static";

// Live mode lists the five pages. In holding mode only the home address exists to a visitor.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = isHolding() ? [routes.home.path] : Object.values(routes).map((r) => r.path);
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
