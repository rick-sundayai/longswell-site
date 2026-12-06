import { about, bench, rick } from "@/content/about";
import { book } from "@/content/book";
import { creditPilotLine, creditRule, pilotStepLines, priceLines } from "@/content/offers";
import { services } from "@/content/services";
import { routes, site } from "@/content/site";
import { caseStudy, work } from "@/content/work";
import { expect, test } from "./support";

const BOOKING_URL = process.env.BOOKING_URL;

test.describe("services and pricing @live", () => {
  test("one block per offer: who, what happens, what you get, how long, price, not included", async ({ page }) => {
    await page.goto(routes.services.path);
    const blocks = page.locator("[data-offer]");
    await expect(blocks).toHaveCount(services.offers.length);
    for (const [i, offer] of services.offers.entries()) {
      const block = blocks.nth(i);
      await expect(block.getByRole("heading", { level: 2 })).toHaveText(offer.name);
      await expect(block.locator("[data-price]")).toHaveText(offer.price);
      for (const field of ["forWho", "whatHappens", "whatYouGet", "howLong", "notIncluded"] as const) {
        await expect(block.getByText(services.labels[field], { exact: true })).toBeVisible();
        await expect(block.getByText(offer[field], { exact: true })).toBeVisible();
      }
    }
  });

  test("the Pilot's three price steps, and the over-three-systems line", async ({ page }) => {
    await page.goto(routes.services.path);
    const pilot = page.locator('[data-offer="pilot"]');
    for (const line of pilotStepLines) await expect(pilot.getByText(line)).toBeVisible();
    await expect(pilot.getByText(/More than three systems is a project from a roadmap/)).toBeVisible();
    await expect(pilot.locator("[data-price]")).toHaveText(priceLines.pilot);
  });

  test("the credit rule in one sentence, and which Pilots earn it", async ({ page }) => {
    await page.goto(routes.services.path);
    await expect(page.getByText(creditRule)).toHaveCount(1);
    await expect(page.getByText(creditPilotLine)).toHaveCount(1);
  });

  test("the assessment steps are drawn as a course, and owners' questions are answered", async ({ page }) => {
    await page.goto(routes.services.path);
    await expect(page.locator("[data-course] > li")).toHaveCount(services.assessmentCourse.stops.length);
    const questions = page.locator("[data-questions] dt");
    expect(await questions.count()).toBeGreaterThanOrEqual(5);
    expect(await questions.count()).toBeLessThanOrEqual(6);
  });

  test("Work Map is always written that way", async ({ page }) => {
    await page.goto(routes.services.path);
    const text = await page.locator("body").innerText();
    const spellings = [...text.matchAll(/work\s?map/gi)].map((m) => m[0]);
    expect(spellings.length).toBeGreaterThan(0);
    expect(new Set(spellings)).toEqual(new Set(["Work Map"]));
  });
});

test.describe("work page @live", () => {
  test("states the relationship, as Rick's track record, with the story sections", async ({ page }) => {
    await page.goto(routes.work.path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(work.hero.heading);
    await expect(page.getByText(caseStudy.relationship)).toBeVisible();
    for (const key of ["problem", "built", "dailyUse"] as const) {
      await expect(page.getByRole("heading", { name: work.headings[key] })).toBeVisible();
      await expect(page.getByText(caseStudy[key])).toBeVisible();
    }
  });

  test("the relationship comes in the agreed order", async ({ page }) => {
    await page.goto(routes.work.path);
    const text = caseStudy.relationship;
    const employee = text.indexOf("employee");
    const consultant = text.indexOf("outside consultant");
    const bench = text.indexOf("Bench");
    expect(employee).toBeGreaterThanOrEqual(0);
    expect(consultant).toBeGreaterThan(employee);
    expect(bench).toBeGreaterThan(consultant);
  });

  test("with no numbers or quote in content, there are no empty results or quote blocks", async ({ page }) => {
    test.skip(!!caseStudy.results || !!caseStudy.quote, "content now has numbers or a quote");
    await page.goto(routes.work.path);
    await expect(page.getByRole("heading", { name: work.headings.results })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: work.headings.quote })).toHaveCount(0);
    await expect(page.locator("[data-results], blockquote")).toHaveCount(0);
  });
});

test.describe("work page with numbers and a quote @complete", () => {
  test("shows the results and the quote", async ({ page }) => {
    await page.goto(routes.work.path);
    await expect(page.getByRole("heading", { name: work.headings.results })).toBeVisible();
    const results = page.locator("[data-results]");
    expect(caseStudy.results?.length).toBeGreaterThan(0);
    for (const result of caseStudy.results ?? []) {
      await expect(results.getByText(result.figure, { exact: true })).toBeVisible();
      await expect(results.getByText(result.label)).toBeVisible();
    }
    await expect(page.locator("blockquote")).toContainText(caseStudy.quote!.text);
  });
});

test.describe("about page @live", () => {
  test("Rick, with his role and one line on what he does today", async ({ page }) => {
    await page.goto(routes.about.path);
    await expect(page.getByRole("heading", { name: rick.name })).toBeVisible();
    await expect(page.getByText(rick.role, { exact: true })).toBeVisible();
    await expect(page.getByText(rick.line)).toBeVisible();
  });

  test("how the Bench works, and Jaerene as a Bench member with name and company only", async ({ page }) => {
    await page.goto(routes.about.path);
    await expect(page.getByRole("heading", { name: about.bench.heading })).toBeVisible();
    for (const point of about.bench.points) await expect(page.getByText(point)).toBeVisible();
    const members = page.locator("[data-bench-member]");
    await expect(members).toHaveCount(bench.length);
    for (const [i, member] of bench.entries()) {
      await expect(members.nth(i)).toHaveText(`${member.name}, ${member.company}`);
    }
  });

  test("Jaerene is never called a partner, co-founder or owner of Long Swell", async ({ page }) => {
    for (const path of [routes.about.path, routes.work.path, routes.home.path]) {
      await page.goto(path);
      const sentences = (await page.locator("main").innerText()).split(/(?<=[.!?])\s+|\n/);
      for (const sentence of sentences.filter((s) => s.includes("Jaerene"))) {
        expect(sentence).not.toMatch(/\bpartner|co-?founder|owner of Long Swell/i);
      }
    }
  });

  test("why the firm is called Long Swell", async ({ page }) => {
    await page.goto(routes.about.path);
    await expect(page.getByRole("heading", { name: about.name.heading })).toBeVisible();
    await expect(page.getByText(about.name.body)).toBeVisible();
  });
});

test.describe("book a call @live", () => {
  test("says what the call is, and the three-working-day promise", async ({ page }) => {
    await page.goto(routes.book.path);
    for (const term of book.terms) await expect(page.getByText(term, { exact: true })).toBeVisible();
    await expect(page.getByText(book.promise)).toBeVisible();
    await expect(page.getByRole("link", { name: site.email }).first()).toHaveAttribute("href", `mailto:${site.email}`);
  });

  test("embeds the calendar from the booking setting in a light panel", async ({ page }) => {
    test.skip(!BOOKING_URL, "no BOOKING_URL in this build");
    await page.route(/calendar\.google\.com/, (route) =>
      route.fulfill({ status: 200, contentType: "text/html", body: "<p>calendar</p>" }),
    );
    await page.goto(routes.book.path);
    const frame = page.locator("iframe[data-calendar]");
    await expect(frame).toHaveAttribute("src", new RegExp(`^${BOOKING_URL!.replace(/[.?*+^$()[\]{}|\\]/g, "\\$&")}`));
    await expect(frame).toHaveAttribute("title", book.calendarTitle);
    await expect(page.locator("[data-calendar-panel]")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  });

  test("with the calendar blocked, a direct booking link and the email are still there", async ({ page }) => {
    test.skip(!BOOKING_URL, "no BOOKING_URL in this build");
    await page.route(/calendar\.google\.com/, (route) => route.abort());
    await page.goto(routes.book.path);
    await expect(page.getByRole("link", { name: book.fallback.direct })).toHaveAttribute("href", BOOKING_URL!);
    await expect(page.getByRole("link", { name: site.email }).first()).toBeVisible();
  });
});

test.describe("book a call with no booking setting @complete", () => {
  test("shows the email and no calendar", async ({ page }) => {
    test.skip(!!BOOKING_URL, "this build has a BOOKING_URL");
    await page.goto(routes.book.path);
    await expect(page.locator("iframe")).toHaveCount(0);
    await expect(page.getByText(book.fallback.noCalendar)).toBeVisible();
    await expect(page.getByRole("link", { name: site.email }).first()).toBeVisible();
  });
});
