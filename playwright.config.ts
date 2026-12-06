import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";
import { siteMode } from "./lib/site-mode";

// The one test seam: the built site in `out/`, served locally, in a real browser.
// Run `pnpm build` first; this config serves what the build produced.
// The suite runs once per site mode: build and test with the same SITE_MODE.
// Tests are tagged @holding, @live, or both.
const mode = siteMode();
const port = 4789;

if (!existsSync("out/index.html")) {
  throw new Error("No built site in out/. Run `pnpm build` before `pnpm test:e2e`.");
}

export default defineConfig({
  testDir: "tests/e2e",
  grep: new RegExp(`@${mode}\\b`),
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: {
    baseURL: `http://localhost:${port}`,
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "pnpm serve",
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
  },
});
