import { readdirSync } from "node:fs";
import type { Page } from "@playwright/test";
import { builtAddresses, expect, test } from "./support";

// Holding mode: the firm is not trading until 1 January 2027, so the public
// domain may only say it exists and is opening. Checked from outside, in a browser.

const SENTENCE =
  "Long Swell Partners helps small and mid-sized businesses find where AI can take work off their team's hands.";
const EMAIL = "hello@longswellpartners.com";

async function expectHoldingPage(page: Page) {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your AI partners for the long ride.");
  await expect(page.getByText("Long Swell Partners", { exact: true })).toBeVisible();
  await expect(page.getByText(SENTENCE)).toBeVisible();
  await expect(page.getByText("Opening January 2027")).toBeVisible();
  await expect(page.getByRole("link", { name: EMAIL })).toHaveAttribute("href", `mailto:${EMAIL}`);
}

test.describe("holding page @holding", () => {
  test("shows the wordmark, promise, sentence, opening line and email", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expectHoldingPage(page);
  });

  test("every built page and any other address shows the holding page", async ({ page }) => {
    const addresses = [...builtAddresses(), "/services", "/work", "/about", "/book", "/some/other/address"];
    for (const address of addresses) {
      await test.step(address, async () => {
        await page.goto(address);
        await expectHoldingPage(page);
      });
    }
  });

  test("offers nothing: no price, offer, booking, form or invitation to start work", async ({ page }) => {
    await page.goto("/");
    const text = await page.locator("body").innerText();

    expect(text, "no price").not.toMatch(/\$|\bprices?\b|\bpricing\b|\bfrom \d/i);
    for (const offer of ["Assessment", "Pilot", "Care Plan", "Roadmap", "Projects from"]) {
      expect(text, `no offer name: ${offer}`).not.toContain(offer);
    }
    expect(text, "no booking").not.toMatch(/\bbook|\bcall\b|\bschedule|\bcalendar/i);
    expect(text, "no invitation to start work").not.toMatch(/get started|start (with|now|today)|hire us|work with us|contact us/i);

    await expect(page.locator("form, input, textarea, select, button, iframe")).toHaveCount(0);
    const hrefs = await page.locator("a[href]").evaluateAll((links) => links.map((a) => a.getAttribute("href")));
    expect(hrefs, "the only link is the email address").toEqual([`mailto:${EMAIL}`]);
  });

  test("no file the build serves carries the full site's copy, even in page data", async ({ request }) => {
    // The visible page is not enough: the page source and the .txt data files Next.js
    // writes for navigation are public too, and must not leak the unlaunched site.
    const files = readdirSync("out", { recursive: true, encoding: "utf8" })
      .map((f) => f.replace(/\\/g, "/"))
      .filter((f) => /\.(html|txt)$/.test(f) && !f.startsWith("_next/"));
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      await test.step(file, async () => {
        const body = await (await request.get(`/${file}`)).text();
        expect(body, "no draft copy").not.toContain("[Draft]");
        for (const offer of ["Assessment", "Pilot", "Care Plan", "Book a free intro call"]) {
          expect(body, `no full-site copy: ${offer}`).not.toContain(offer);
        }
      });
    }
  });

  test("has a title, description and share image, and may be indexed", async ({ page, request }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("Long Swell Partners");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", SENTENCE);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);

    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(image).toMatch(/^https:\/\/longswellpartners\.com\//);
    const imageResponse = await request.get(new URL(image!).pathname);
    expect(imageResponse.status()).toBe(200);
    expect(imageResponse.headers()["content-type"]).toBe("image/png");
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute("content", /.+/);

    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toMatch(/Allow: \//);
    expect(robots).not.toMatch(/Disallow: \/\s*$/m);
  });

  test("the chart background is one fixed SVG behind the top section", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("canvas")).toHaveCount(0);
    const chart = page.locator('[data-chart] > svg[aria-hidden="true"]');
    await expect(chart).toHaveCount(1);
    await expect(chart.locator("path")).toHaveCount(9);
    await expect(chart.locator("text")).toHaveCount(34);
    // Nothing on the page sits outside the charted top section.
    await expect(page.locator("main > :not([data-chart])")).toHaveCount(0);
  });

  test("coral appears only as the keyboard focus ring", async ({ page }) => {
    await page.goto("/");
    const coralUses = await page.locator("body *").evaluateAll((elements) =>
      elements.flatMap((el) => {
        const s = getComputedStyle(el);
        return [s.color, s.backgroundColor, s.borderTopColor, s.fill, s.stroke]
          .filter((value) => value === "rgb(242, 122, 98)")
          .map(() => el.tagName);
      }),
    );
    expect(coralUses).toEqual([]);

    await page.keyboard.press("Tab");
    const focused = page.locator(":focus");
    await expect(focused).toHaveAttribute("href", `mailto:${EMAIL}`);
    await expect(focused).toHaveCSS("outline-color", "rgb(242, 122, 98)");
    await expect(focused).toHaveCSS("outline-style", "solid");
  });

  test("text meets WCAG AA contrast against the page background", async ({ page }) => {
    await page.goto("/");
    const failures = await page.evaluate(() => {
      const parse = (c: string) => (c.match(/[\d.]+/g) ?? []).map(Number);
      const luminance = ([r = 0, g = 0, b = 0]: number[]) => {
        const lin = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
        return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
      };
      const background = luminance(parse(getComputedStyle(document.body).backgroundColor));
      const out: string[] = [];
      for (const el of Array.from(document.body.querySelectorAll<HTMLElement>("*"))) {
        const ownText = Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent?.trim());
        if (!ownText || el.closest("svg")) continue;
        const s = getComputedStyle(el);
        const fg = luminance(parse(s.color));
        const ratio = (Math.max(fg, background) + 0.05) / (Math.min(fg, background) + 0.05);
        const size = parseFloat(s.fontSize);
        const large = size >= 24 || (size >= 18.66 && Number(s.fontWeight) >= 700);
        if (ratio < (large ? 3 : 4.5)) out.push(`${el.tagName} "${el.textContent?.trim()}" ${ratio.toFixed(2)}`);
      }
      return out;
    });
    expect(failures).toEqual([]);
  });

  test("is one column on a phone with nothing wider than the screen", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("/");
    await expectHoldingPage(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
