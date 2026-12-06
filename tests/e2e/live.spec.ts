import { expect, test } from "@playwright/test";

// Live mode: the full site. The five pages arrive in tickets #5 to #9; for now
// this only proves the holding page is not what live mode serves.

test.describe("live site @live", () => {
  test("the home page is not the holding page", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Long Swell Partners/);
    await expect(page.getByText("Opening January 2027")).toHaveCount(0);
  });

  test("carries none of the holding page's description or share image", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);
    const descriptions = await page
      .locator('meta[name="description"]')
      .evaluateAll((tags) => tags.map((tag) => tag.getAttribute("content") ?? ""));
    expect(descriptions.join(" ")).not.toContain("helps small and mid-sized businesses");
  });

  test("an unknown address is a not-found page, not the holding page", async ({ page }) => {
    const response = await page.goto("/no-such-page");
    expect(response?.status()).toBe(404);
    await expect(page.getByText("Opening January 2027")).toHaveCount(0);
  });
});
