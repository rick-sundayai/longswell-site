import { home } from "@/content/home";
import { priceLines, printedAmounts } from "@/content/offers";
import { routes, site } from "@/content/site";
import { builtPages, dollarAmounts, expect, test } from "./support";

// Live mode: the full site. Checked from outside, against the built pages.

test.describe("live site @live", () => {
  test("the homepage is served, not the holding page", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page.getByText("Opening January 2027")).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(site.promise);
  });

  test("no page carries the holding page's description or share image", async ({ page }) => {
    for (const address of builtPages()) {
      await test.step(address, async () => {
        await page.goto(address);
        await expect(page.locator('meta[property="og:image"][content*="holding"]')).toHaveCount(0);
        const descriptions = await page
          .locator('meta[name="description"]')
          .evaluateAll((tags) => tags.map((tag) => tag.getAttribute("content") ?? ""));
        expect(descriptions.join(" ")).not.toContain("helps small and mid-sized businesses");
      });
    }
  });

  test("an unknown address is a not-found page, not the holding page", async ({ page }) => {
    const response = await page.goto("/no-such-page");
    expect(response?.status()).toBe(404);
    await expect(page.getByText("Opening January 2027")).toHaveCount(0);
  });
});

test.describe("header and footer on every page @live", () => {
  test("header: wordmark, coordinates line and the one main button, leading to Book a call", async ({ page }) => {
    for (const address of builtPages()) {
      await test.step(address, async () => {
        await page.goto(address);
        const header = page.getByRole("banner");
        await expect(header.getByRole("link", { name: site.name })).toHaveAttribute("href", "/");
        await expect(header.getByText(site.coordinates)).toBeVisible();
        const button = header.getByRole("link", { name: site.button, exact: true });
        await expect(button).toBeVisible();
        await expect(button).toHaveAttribute("href", routes.book.path);
      });
    }
  });

  test("every main button carries the same words and leads to Book a call, never straight to the calendar", async ({ page }) => {
    for (const address of builtPages()) {
      await test.step(address, async () => {
        await page.goto(address);
        const hrefs = await page
          .getByRole("link", { name: site.button, exact: true })
          .evaluateAll((links) => links.map((a) => a.getAttribute("href")));
        expect(hrefs.length).toBeGreaterThan(0);
        expect(new Set(hrefs)).toEqual(new Set([routes.book.path]));
        const buttonLike = await page.locator("[data-main-button]").allInnerTexts();
        expect(new Set(buttonLike)).toEqual(new Set([site.button]));
      });
    }
  });

  test("clicking the header button reaches the Book a call page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("banner").getByRole("link", { name: site.button }).click();
    await expect(page).toHaveURL(/\/book$/);
  });

  test("footer: address, public email and the ownership line", async ({ page }) => {
    for (const address of builtPages()) {
      await test.step(address, async () => {
        await page.goto(address);
        const footer = page.getByRole("contentinfo");
        await expect(footer.getByText(site.address)).toBeVisible();
        await expect(footer.getByRole("link", { name: site.email })).toHaveAttribute("href", `mailto:${site.email}`);
        await expect(footer.getByText(site.ownershipLine)).toBeVisible();
        await expect(page.locator("body")).not.toContainText("richard@");
      });
    }
  });
});

test.describe("homepage @live", () => {
  test("top section: label, promise, description, button and the beside-button line, with no price", async ({ page }) => {
    await page.goto("/");
    const top = page.locator("[data-chart]");
    await expect(top.getByText(home.hero.label)).toBeVisible();
    await expect(top.getByRole("heading", { level: 1 })).toHaveText(site.promise);
    await expect(top.getByText(home.hero.lede)).toBeVisible();
    await expect(top.getByRole("link", { name: site.button })).toHaveAttribute("href", routes.book.path);
    await expect(top.getByText(site.besideButton)).toBeVisible();
    expect(dollarAmounts(await top.innerText()), "no price beside the button").toEqual([]);
  });

  test("the course: four stops in order, each with its price; $2,500 sits on the first stop", async ({ page }) => {
    await page.goto("/");
    const stops = page.locator("[data-course] > li");
    await expect(stops).toHaveCount(4);
    for (const [i, stop] of home.course.stops.entries()) {
      await expect(stops.nth(i).getByRole("heading")).toHaveText(stop.name);
      await expect(stops.nth(i).locator("[data-price]")).toHaveText(stop.price);
    }
    await expect(stops.first().locator("[data-price]")).toHaveText(priceLines.assessment);
  });

  test("how we work: the ownership heading and its three points", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: home.howWeWork.heading })).toBeVisible();
    for (const point of home.howWeWork.points) {
      await expect(page.getByRole("heading", { name: point.title })).toBeVisible();
      await expect(page.getByText(point.body)).toBeVisible();
    }
  });

  test("a short TTI summary links to the Work page", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("SalesPro and RecruiterPro").first()).toBeVisible();
    await expect(page.getByRole("link", { name: home.work.more })).toHaveAttribute("href", routes.work.path);
  });

  test("ends with an invitation to book", async ({ page }) => {
    await page.goto("/");
    const closing = page.locator("[data-closing]");
    await expect(closing.getByRole("heading", { name: home.closing.heading })).toBeVisible();
    await expect(closing.getByRole("link", { name: site.button })).toHaveAttribute("href", routes.book.path);
  });

  test("no examples section, and the firm is never called an operations firm", async ({ page }) => {
    await page.goto("/");
    const text = await page.locator("body").innerText();
    expect(text).not.toMatch(/what we could build/i);
    expect(text).not.toMatch(/\boperations\b/i);
  });
});

test.describe("prices are written once @live", () => {
  test("every dollar figure on every page is a value from the content module", async ({ page }) => {
    for (const address of builtPages()) {
      await test.step(address, async () => {
        await page.goto(address);
        const shown = dollarAmounts(await page.locator("body").innerText());
        for (const amount of shown) expect(printedAmounts, `${address} shows $${amount}`).toContain(amount);
      });
    }
  });

  test("the homepage shows each offer's price line", async ({ page }) => {
    await page.goto("/");
    for (const line of Object.values(priceLines)) await expect(page.getByText(line, { exact: true })).toBeVisible();
  });
});
