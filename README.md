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
pnpm build              # static export → out/
pnpm test:e2e           # Playwright against the built out/ (build first)
pnpm check-types
pnpm lint
pnpm check              # all four, in CI order
```

First time on a machine, install the test browser: `pnpm exec playwright install chromium`.

## Testing

One seam: the built site, served locally, in a real browser (Playwright). Tests check what a visitor sees, not how components are built. CI (`.github/workflows/ci.yml`) runs types, lint, build and the browser test on every pull request and on `main`.

## One-time setup Rick does

These need Rick's accounts, so they are not done in code.

### 1. Push and protect `main`

1. Push `main` to GitHub.
2. In the repo on GitHub: Settings → Rules → Rulesets → New branch ruleset. Target the default branch. Turn on "Require a pull request before merging" and "Require status checks to pass", and add the check **Types, lint, build and browser test**. (The check appears in the list after CI has run once.)

From then on a failing change cannot merge.

Caveat: GitHub enforces rulesets on a private repo only on a paid plan (Pro, Team or Enterprise). On GitHub Free the ruleset saves but does not block anything, so CI only flags failures. Open decision for Rick: make the repo public, use a paid plan, or accept that CI warns without blocking.

### 2. Link Vercel (existing account, free plan)

1. vercel.com → Add New → Project → import `rick-sundayai/longswell-site` into "Rick Love's projects".
2. Framework preset: Next.js. Leave build and output settings on their defaults. The repo pins pnpm 12.16.1: if the first build installs with an older pnpm and fails, add the environment variable `ENABLE_EXPERIMENTAL_COREPACK=1` (all environments) and redeploy.
3. Deploy. Every branch now gets a preview link.
4. Settings → Deployment Protection: check that Vercel Authentication covers preview deployments, so previews stay private.
5. Do not add `longswellpartners.com` to the project yet. That happens with the holding page (tickets #3 and #4). Do not touch the domain's mail DNS records.

No new paid account or paid feature is needed.
