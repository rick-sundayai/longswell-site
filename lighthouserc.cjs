// Lighthouse CI against the built site in out/: every page the build produced,
// except the not-found pages, must score 90 or more for performance, accessibility
// and search (SEO). New pages are picked up from out/ without extra work.
// Run after a build: `pnpm lighthouse`.
const { readdirSync } = require("node:fs");

const port = 4789;
const urls = readdirSync("out", { recursive: true, encoding: "utf8" })
  .filter((f) => f.endsWith(".html") && !/^(404|_not-found)\.html$/.test(f))
  .map((f) => `http://localhost:${port}/${f.replace(/\\/g, "/").replace(/(index)?\.html$/, "")}`);

module.exports = {
  ci: {
    collect: {
      url: urls,
      startServerCommand: "pnpm serve",
      startServerReadyPattern: "Accepting connections",
      numberOfRuns: 3,
      settings: { chromeFlags: "--headless=new --no-sandbox" },
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.9, aggregationMethod: "median-run" }],
        "categories:accessibility": ["error", { minScore: 0.9, aggregationMethod: "median-run" }],
        "categories:seo": ["error", { minScore: 0.9, aggregationMethod: "median-run" }],
      },
    },
    upload: { target: "filesystem", outputDir: ".lighthouseci" },
  },
};
