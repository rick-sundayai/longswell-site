import { existsSync, readFileSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";
import { siteMode } from "./lib/site-mode";

// The one test seam: the built site in `out/`, served locally, in a real browser.
// Use `pnpm test:holding`, `pnpm test:live` or `pnpm test:complete`: each builds and
// tests in the same mode. Tests are tagged @holding, @live, or both. A build with
// CONTENT_FIXTURE=complete (fixture case-study numbers and quote, no booking setting)
// runs the @complete tests.
const fixture = process.env.CONTENT_FIXTURE === "complete";
const mode = siteMode();
const tag = fixture ? "complete" : mode;
const port = 4789;

if (!existsSync("out/index.html")) {
  throw new Error("No built site in out/. Run `pnpm test:holding` or `pnpm test:live`, which build first.");
}

// Refuse to test one mode against another mode's build: the failures would look like page bugs.
const builtHolding = readFileSync("out/index.html", "utf8").includes("Opening January 2027");
const builtFixture = existsSync("out/work.html") && readFileSync("out/work.html", "utf8").includes("[Fixture]");
if (builtHolding !== (mode === "holding") || (!builtHolding && builtFixture !== fixture)) {
  const built = builtHolding ? "holding" : builtFixture ? "live with fixtures" : "live";
  throw new Error(`out/ holds a ${built} build, but this run tests ${tag}. Use pnpm test:${tag}, which builds first.`);
}

export default defineConfig({
  testDir: "tests/e2e",
  grep: new RegExp(`@${tag}\\b`),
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
