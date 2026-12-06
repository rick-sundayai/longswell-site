import { readdirSync } from "node:fs";
import { test as base, type Page } from "@playwright/test";

export { expect } from "@playwright/test";

/**
 * `test` with the outside world stubbed. On Vercel the analytics script is served at
 * /_vercel/insights; the local server has no such path, so answer it with an empty
 * script instead of a 404 the error checks would trip on. The booking calendar is
 * answered locally too, so no test reaches Google. A test can override either route.
 */
export const test = base.extend<{ page: Page }>({
  page: async ({ page }, provide) => {
    await page.route("**/_vercel/**", (route) =>
      route.fulfill({ status: 200, contentType: "application/javascript", body: "" }),
    );
    await page.route(/calendar\.google\.com/, (route) =>
      route.fulfill({ status: 200, contentType: "text/html", body: "<p>Calendar stub</p>" }),
    );
    await provide(page);
  },
});

/** Every HTML file the build produced, as the address a visitor would type. */
export function builtAddresses(): string[] {
  return readdirSync("out", { recursive: true, encoding: "utf8" })
    .filter((f) => f.endsWith(".html"))
    .map((f) => "/" + f.replace(/\\/g, "/").replace(/(index)?\.html$/, ""));
}

/** The site's real pages: every built page except the not-found ones. New pages are picked up automatically. */
export function builtPages(): string[] {
  return builtAddresses().filter((a) => !/^\/(404|_not-found)$/.test(a));
}

/** All dollar figures in a piece of text, as numbers. */
export function dollarAmounts(text: string): number[] {
  return [...text.matchAll(/\$\s?([\d,]+(?:\.\d+)?)/g)].map((m) => Number(m[1]!.replace(/,/g, "")));
}
