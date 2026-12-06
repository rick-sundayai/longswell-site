// Makes public/share/holding.png: the holding page at share-card size (1200×630).
// Run with `pnpm share-image`, which builds in holding mode first.
import { spawn } from "node:child_process";
import { chromium } from "@playwright/test";

const port = 4790;

async function waitForServer(url, timeoutMs = 20_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      // not up yet
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error(`Server at ${url} did not start within ${timeoutMs / 1000}s.`);
}
const server = spawn("pnpm", ["exec", "serve", "out", "--listen", String(port), "--no-clipboard"], { stdio: "ignore" });

try {
  await waitForServer(`http://localhost:${port}/`);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(`http://localhost:${port}/`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "public/share/holding.png" });
  await browser.close();
  console.log("Wrote public/share/holding.png");
} finally {
  server.kill();
}
