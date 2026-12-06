import { routes, site } from "@/content/site";
import { builtPages, expect, test } from "./support";

// Search, sharing and accessibility checks across every built page. They read the
// list of pages from the build, so a new page is covered without extra work.

const ROUTE_PATHS = Object.values(routes).map((r) => r.path);

test.describe("search and sharing @live", () => {
  test("each page has its own title, description and share image", async ({ page, request }) => {
    const seen = { title: new Set<string>(), description: new Set<string>(), image: new Set<string>() };
    const pages = builtPages();
    for (const path of pages) {
      await test.step(path, async () => {
        await page.goto(path);
        const title = await page.title();
        const description = await page.locator('meta[name="description"]').getAttribute("content");
        const image = await page.locator('meta[property="og:image"]').getAttribute("content");
        expect(title).toContain(site.name);
        expect(description).toBeTruthy();
        expect(image).toMatch(/^https:\/\/longswellpartners\.com\/share\/.+\.png$/);
        const response = await request.get(new URL(image!).pathname);
        expect(response.status(), `${image} exists`).toBe(200);
        expect(response.headers()["content-type"]).toBe("image/png");
        await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
        seen.title.add(title);
        seen.description.add(description!);
        seen.image.add(image!);
      });
    }
    expect(seen.title.size).toBe(pages.length);
    expect(seen.description.size).toBe(pages.length);
    expect(seen.image.size).toBe(pages.length);
  });

  test("the sitemap lists the five pages, and the build has no page outside them", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const listed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
    expect(new Set(listed)).toEqual(new Set(ROUTE_PATHS));
    expect(new Set(builtPages())).toEqual(new Set(ROUTE_PATHS));
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Sitemap: https://longswellpartners.com/sitemap.xml");
  });

  test("no internal link on any page is broken", async ({ page, request }) => {
    const links = new Set<string>();
    for (const address of builtPages()) {
      await page.goto(address);
      const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
      for (const href of hrefs) {
        if (href.startsWith("/") || href.startsWith("#")) links.add(href.startsWith("#") ? `${address}${href}` : href);
      }
    }
    expect(links.size).toBeGreaterThan(0);
    for (const link of links) {
      const [path, fragment] = link.split("#");
      const response = await request.get(path || "/");
      expect(response.status(), `${link} loads`).toBe(200);
      if (fragment) {
        await page.goto(path || "/");
        await expect(page.locator(`[id="${fragment}"]`), `${link} has a target`).toHaveCount(1);
      }
    }
  });
});

test.describe("accessibility on every page @live", () => {
  test("a skip link comes first and jumps to the main content", async ({ page }) => {
    for (const address of builtPages()) {
      await test.step(address, async () => {
        await page.goto(address);
        await page.keyboard.press("Tab");
        const focused = page.locator(":focus");
        await expect(focused).toHaveText(site.skipLink);
        await expect(focused).toBeVisible();
        await expect(focused).toHaveAttribute("href", "#main");
        await expect(page.locator("main#main")).toHaveCount(1);
      });
    }
  });

  test("keyboard focus is visible as a coral ring on every link", async ({ page }) => {
    test.setTimeout(120_000);
    for (const address of builtPages()) {
      await test.step(address, async () => {
        await page.goto(address);
        const count = await page.locator("a[href]").count();
        for (let i = 0; i < count; i++) {
          await page.keyboard.press("Tab");
          // Read the focused element directly: focus can move into the calendar frame.
          const focused = await page.evaluate(() => {
            const el = document.activeElement;
            if (!el || el.tagName !== "A") return null;
            const s = getComputedStyle(el);
            return { text: el.textContent, style: s.outlineStyle, color: s.outlineColor };
          });
          if (!focused) break;
          expect(focused, `focus ring on "${focused.text}"`).toMatchObject({ style: "solid", color: "rgb(242, 122, 98)" });
        }
      });
    }
  });

  test("coral appears only on the main button, the first stop of the course and focus rings", async ({ page }) => {
    for (const address of builtPages()) {
      await test.step(address, async () => {
        await page.goto(address);
        const stray = await page.locator("body *").evaluateAll((elements) =>
          elements.flatMap((el) => {
            const s = getComputedStyle(el);
            const before = getComputedStyle(el, "::before");
            const coral = "rgb(242, 122, 98)";
            const uses = [s.color, s.backgroundColor, s.borderTopColor, before.backgroundColor, before.borderTopColor];
            if (!uses.includes(coral)) return [];
            return el.closest("[data-main-button], [data-first-stop]") ? [] : [`${el.tagName}.${el.className}`];
          }),
        );
        expect(stray).toEqual([]);
      });
    }
  });

  test("text meets WCAG AA contrast", async ({ page }) => {
    for (const address of builtPages()) {
      await test.step(address, async () => {
        await page.goto(address);
        const failures = await page.evaluate(() => {
          const parse = (c: string) => (c.match(/[\d.]+/g) ?? []).map(Number);
          const lum = ([r = 0, g = 0, b = 0]: number[]) => {
            const f = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
            return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
          };
          const backgroundOf = (el: Element | null): number[] => {
            for (let e = el; e; e = e.parentElement) {
              const c = parse(getComputedStyle(e).backgroundColor);
              if (c.length === 3 || (c.length === 4 && c[3] !== 0)) return c;
            }
            return parse(getComputedStyle(document.body).backgroundColor);
          };
          const out: string[] = [];
          for (const el of Array.from(document.body.querySelectorAll<HTMLElement>("*"))) {
            const own = Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent?.trim());
            if (!own || el.closest("svg, iframe, [data-calendar-panel]") || !el.checkVisibility()) continue;
            const s = getComputedStyle(el);
            const fg = lum(parse(s.color));
            const bg = lum(backgroundOf(el));
            const ratio = (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
            const size = parseFloat(s.fontSize);
            const large = size >= 24 || (size >= 18.66 && Number(s.fontWeight) >= 700);
            if (ratio < (large ? 3 : 4.5)) out.push(`${el.tagName} "${el.textContent?.trim().slice(0, 40)}" ${ratio.toFixed(2)}`);
          }
          return out;
        });
        expect(failures).toEqual([]);
      });
    }
  });

  test("one column on a phone, with the main button reachable in the header", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    for (const address of builtPages()) {
      await test.step(address, async () => {
        await page.goto(address);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow).toBeLessThanOrEqual(0);
        await expect(page.getByRole("banner").getByRole("link", { name: site.button })).toBeInViewport();
      });
    }
  });

  test("motion stops when the visitor asks for reduced motion", async ({ page }) => {
    // The main button has a hover transition; under reduced motion it must have none.
    await page.goto("/");
    const button = page.locator("[data-main-button]").first();
    expect(await button.evaluate((el) => getComputedStyle(el).transitionDuration)).not.toBe("0s");
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const address of builtPages()) {
      await test.step(address, async () => {
        await page.goto(address);
        const moving = await page.locator("*").evaluateAll(
          (elements) =>
            elements.filter((el) => {
              const s = getComputedStyle(el);
              return s.animationName !== "none" || s.transitionDuration.split(",").some((d) => parseFloat(d) > 0);
            }).length,
        );
        expect(moving).toBe(0);
      });
    }
  });
});
