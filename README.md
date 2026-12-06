# longswell-site

The website for Long Swell Partners, on `longswellpartners.com`. A holding page in December 2026, then five pages from Monday 4 January 2027.

Next.js App Router, TypeScript and Tailwind, exported as fully static pages (`output: 'export'`). No server code, database, form service or CMS.

## Read first

- `docs/superpowers/specs/2026-12-06-longswell-site-design.md`: the design spec, source of truth for copy and look.
- `docs/handoff.md`: the 6 December handoff, with the "Do not" list.
- `CONTEXT.md`: the glossary (the Bench, Work Map, AI Roadmap, Next Steps).
- `docs/reference/prototype.html`: the approved prototype. Variant D, "Night chart", is the look. Take the look and copy from it, not the code. Two lines of its copy are corrected in the spec (the Pilot price and the sentence about Jaerene), and its "What we could build for you" examples are removed.
- Spec and tickets: GitHub issues on `rick-sundayai/longswell-site` (#1 is the spec).

## Commands

```
pnpm install            # no pnpm on the machine? npx pnpm@12.16.1 install
pnpm dev                # local dev server
pnpm build              # static export → out/, in the mode SITE_MODE says
pnpm test:holding       # build in holding mode, then run the holding browser tests
pnpm test:live          # build in live mode, then run the live browser tests
pnpm share-image        # remake public/share/holding.png from a fresh holding build
pnpm check-types
pnpm lint
pnpm check              # everything, in CI order
```

First time on a machine, install the test browser: `pnpm exec playwright install chromium`.

## Site mode

One setting, `SITE_MODE`, chooses what the whole site is. It is read at build time, and only `lib/site-mode.ts` reads it.

- `holding`: every address shows the one-screen holding page. No prices, offers or booking.
- `live`: the full site.
- Unset means `holding`, so a missing setting can never publish the full site. Any other value fails the build.

For local work on the full site, copy `.env.example` to `.env.local` (it sets `live`). For tests, use `pnpm test:holding` or `pnpm test:live`: they build and test in the same mode. The test runner does not read `.env.local`, so a plain `pnpm build` then `pnpm test:e2e` can test one mode against the other's build.

Production stays on `holding` until Monday 4 January 2027. Previews are always `live`, so the full site can be reviewed before launch. Launching means changing Production to `live` and redeploying, and going back means changing it back.

## Testing

One seam: the built site, served locally, in a real browser (Playwright). Tests check what a visitor sees, not how components are built. The suite runs once per site mode: tests are tagged `@holding`, `@live` or both, and each mode is tested against its own build. CI (`.github/workflows/ci.yml`) runs types, lint and both modes on every pull request and on `main`.

## One-time setup Rick does

These need Rick's accounts, so they are not done in code.

### 1. Push and protect `main`

1. Push `main` to GitHub.
2. In the repo on GitHub: Settings → Rules → Rulesets → New branch ruleset. Target the default branch. Turn on "Require a pull request before merging" and "Require status checks to pass", and add the check **Types, lint, build and browser test**. (The check appears in the list after CI has run once.)

From then on a failing change cannot merge. (The repo is public, so GitHub enforces this on the free plan.)

### 2. Link Vercel (existing account, free plan)

1. vercel.com → Add New → Project → import `rick-sundayai/longswell-site` into "Rick Love's projects".
2. Framework preset: Next.js. Leave build and output settings on their defaults. The repo pins pnpm 12.16.1: if the first build installs with an older pnpm and fails, add the environment variable `ENABLE_EXPERIMENTAL_COREPACK=1` (all environments) and redeploy.
3. Before the first deploy, under Environment Variables, add `SITE_MODE` twice: `holding` for Production, and `live` for Preview. (Leaving Production unset also gives holding, but setting it makes launch day a one-value change.)
4. Deploy. Every branch now gets a preview link showing the full site.
5. Settings → Deployment Protection: check that Vercel Authentication covers preview deployments, so previews stay private. Vercel also keeps previews out of search engines.
6. Do not add `longswellpartners.com` to the project yet. That is ticket #4, done with Rick. Do not touch the domain's mail DNS records.

No new paid account or paid feature is needed.
