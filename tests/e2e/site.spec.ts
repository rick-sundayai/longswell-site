import { expect, test } from "@playwright/test";

// Checks that hold in both site modes.

test.describe("every mode @holding @live", () => {
  test("the home page loads without errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    expect(errors).toEqual([]);
  });

  test("fonts come from the site itself, and nothing loads from another host", async ({ page, baseURL }) => {
    const elsewhere: string[] = [];
    const fonts: string[] = [];
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (url.origin !== new URL(baseURL!).origin) elsewhere.push(request.url());
      else if (request.resourceType() === "font") fonts.push(url.pathname);
    });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(elsewhere).toEqual([]);
    expect(fonts.length).toBeGreaterThanOrEqual(3);
    expect(fonts.every((path) => path.endsWith(".woff2"))).toBe(true);
  });

  test("motion is off when the visitor asks for reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const moving = await page.locator("*").evaluateAll((elements) =>
      elements
        .map((el) => getComputedStyle(el))
        .filter((s) => s.animationName !== "none" || (s.transitionDuration !== "0s" && s.transitionProperty !== "none"))
        .length,
    );
    expect(moving).toBe(0);
  });
});
