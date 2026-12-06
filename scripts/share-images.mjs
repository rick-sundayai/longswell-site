// Makes the share images in public/share/, one per page, at share-card size (1200×630).
// Run with `pnpm share-images`. It builds the site itself, so it always pictures
// the right mode:
//   holding.png        the holding page, from a holding build
//   <page>.png         a card for each page of the full site, from a live build:
//                      wordmark, the page's name (from its title, never draft copy),
//                      the coordinates line, on the chart.
// Re-run after changing a page title, and once more at launch review.
import { spawn, spawnSync } from "node:child_process";
import { chromium } from "@playwright/test";

const port = 4790;
const origin = `http://localhost:${port}`;
const pages = { home: "/", services: "/services", work: "/work", about: "/about", book: "/book" };

function build(mode) {
  const result = spawnSync("pnpm", ["exec", "next", "build"], {
    stdio: "inherit",
    env: { ...process.env, SITE_MODE: mode, ALLOW_DRAFTS: "1" },
  });
  if (result.status !== 0) throw new Error(`${mode} build failed`);
}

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

async function withServer(run) {
  const server = spawn("pnpm", ["exec", "serve", "out", "--listen", String(port), "--no-clipboard"], { stdio: "ignore" });
  try {
    await waitForServer(`${origin}/`);
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
      await page.route("**/_vercel/**", (route) => route.fulfill({ status: 200, body: "" }));
      await run(page);
    } finally {
      await browser.close();
    }
  } finally {
    server.kill();
  }
}

build("holding");
await withServer(async (page) => {
  await page.goto(`${origin}/`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "public/share/holding.png" });
  console.log("Wrote public/share/holding.png");
});

build("live");
await withServer(async (page) => {
  for (const [key, path] of Object.entries(pages)) {
    await page.goto(`${origin}${path}`);
    await page.evaluate(() => {
      const chart = document.querySelector("[data-chart] svg")?.outerHTML ?? "";
      const wordmark = document.querySelector("header a")?.textContent ?? "";
      const coordinates = document.querySelector("header span")?.textContent ?? "";
      const title = document.title;
      const name = location.pathname === "/" ? document.querySelector("h1")?.textContent : title.split(" · ")[0];
      document.body.innerHTML = `
        <div style="position:relative;width:1200px;height:630px;overflow:hidden;background:var(--color-deep)">
          ${chart}
          <div style="position:absolute;inset:0;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between">
            <span class="font-display text-[22px] font-bold tracking-[0.14em] text-foam uppercase">${wordmark}</span>
            <span class="font-display font-bold text-foam" style="font-size:84px;line-height:1;letter-spacing:-0.03em;max-width:15ch">${name}</span>
            <span class="font-mono text-[18px] text-mist">${coordinates}</span>
          </div>
        </div>`;
    });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `public/share/${key}.png` });
    console.log(`Wrote public/share/${key}.png`);
  }
});
