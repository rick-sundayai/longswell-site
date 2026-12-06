# longswell-site

The website for Long Swell Partners, on `longswellpartners.com`. A holding page in December 2026, then five pages from Monday 4 January 2027: Home, Services and pricing, Work, About, Book a call.

Next.js App Router, TypeScript and Tailwind, exported as fully static pages (`output: 'export'`). No server code, database, form service or CMS.

## Read first

- `docs/superpowers/specs/2026-12-06-longswell-site-design.md`: the design spec, source of truth for copy and look.
- `docs/handoff.md`: the 6 December handoff, with the "Do not" list.
- `CONTEXT.md`: the glossary (the Bench, Work Map, AI Roadmap, Next Steps).
- `docs/reference/prototype.html`: the approved prototype. Variant D, "Night chart", is the look. Take the look and copy from it, not the code. Two lines of its copy are corrected in the spec (the Pilot price and the sentence about Jaerene), and its "What we could build for you" examples are removed.
- Spec and tickets: GitHub issues on `rick-sundayai/longswell-site` (#1 is the spec).

## Where things live

- `content/`: everything a visitor reads. `offers.ts` holds every price, written once. `site.ts` holds site-wide facts (name, email, button wording, menu). One file per page for the rest. Pages hold no copy of their own.
- `components/`: the header and footer (`site-frame.tsx`), the main button, the chart background, the course, the holding page.
- `app/(site)/`: the five pages. Its layout serves the holding page instead of any of them in holding mode.
- `lib/`: the only code that reads settings: `site-mode.ts` (SITE_MODE), `booking.ts` (BOOKING_URL).
- `scripts/guard.mjs`: the build guard (below). `scripts/share-images.mjs`: makes `public/share/*.png`.

## Commands

```
pnpm install            # no pnpm on the machine? npx pnpm@12.16.1 install
pnpm dev                # local dev server
pnpm build              # static export → out/, in the mode SITE_MODE says, then the build guard
pnpm test:unit          # build guard unit tests
pnpm test:holding       # build in holding mode, then run the holding browser tests
pnpm test:live          # build in live mode (drafts allowed, a test booking address), then the live tests
pnpm test:complete      # build the Work page with fixture numbers and a quote, no booking address; test both
pnpm lighthouse         # Lighthouse on every page of the last build: 90+ for performance, accessibility, SEO
pnpm launch-check       # a live build with drafts NOT allowed: fails until all draft copy is replaced
pnpm share-images       # remake public/share/*.png (re-run after changing a page title)
pnpm check-types
pnpm lint
pnpm check              # everything, in CI order
```

First time on a machine, install the test browser: `pnpm exec playwright install chromium`.

## Settings

All read at build time. Changing one in Vercel needs a redeploy.

| Setting | Values | Where |
| --- | --- | --- |
| `SITE_MODE` | `holding` or `live`. Unset means `holding`; anything else fails the build | Production: `holding` until launch. Preview: `live` |
| `ALLOW_DRAFTS` | `1` lets draft copy through the build guard | Preview only, until launch review. Never Production |
| `BOOKING_URL` | The appointment schedule's public booking page (https). Empty means "write to us" instead of a calendar | Production and Preview, once the schedule exists |

For local work on the full site, copy `.env.example` to `.env.local`.

### Holding and live

- `holding`: every address shows the one-screen holding page. No prices, offers or booking.
- `live`: the full site.

Production stays on `holding` until Monday 4 January 2027. Previews are always `live`, so the full site can be reviewed before launch. Launching means changing Production to `live` and redeploying; going back means changing it back.

### Draft copy and the build guard

Copy that is not final is written with `draft("...")` in `content/`, which prints it with a `[Draft]` marker so it is easy to spot on a preview. Draft means one of: wording the build wrote that Rick has not approved, copy that waits on the positioning decision, or anything about TTI and Jaerene that waits on her written sign-off.

`pnpm build` ends with the build guard, which reads every built page and fails the build on:

- `[Draft]` copy, unless `ALLOW_DRAFTS=1`
- test fixture content (`[Fixture]`), unless it is a test build
- the name of Rick's employer
- a Bench member called a partner, co-founder or owner of Long Swell
- "operations" describing the firm

Production never has `ALLOW_DRAFTS`, so if Production is switched to `live` while drafts remain, the build fails and the holding page stays up. To approve a line, remove its `draft(...)` wrapper. `pnpm launch-check` shows what is left.

## Testing

One seam: the built site, served locally, in a real browser (Playwright). Tests check what a visitor sees, not how components are built. Tests are tagged `@holding`, `@live` (or both) and `@complete`, and each is run against its own build; the test runner refuses a build made in another mode. Checks that cover "every page" read the list of pages from the build, so new pages are covered without extra work.

CI (`.github/workflows/ci.yml`) runs on every pull request and on `main`: types, lint, the guard's unit tests, all three browser runs, and Lighthouse on holding and live. The last step, "Launch readiness", reports leftover draft copy without blocking; at launch review, remove its `continue-on-error` line so drafts block merging.

## One-time setup Rick does

These need Rick's accounts, so they are not done in code.

### 1. Push and protect `main`

1. Push `main` to GitHub.
2. In the repo on GitHub: Settings → Rules → Rulesets → New branch ruleset. Target the default branch. Turn on "Require a pull request before merging" and "Require status checks to pass", and add the check **Types, lint, build and browser test**. (The check appears in the list after CI has run once.)

From then on a failing change cannot merge. (The repo is public, so GitHub enforces this on the free plan.)

### 2. Link Vercel (existing account, free plan)

1. vercel.com → Add New → Project → import `rick-sundayai/longswell-site` into "Rick Love's projects".
2. Framework preset: Next.js. Leave build and output settings on their defaults. The repo pins pnpm 12.16.1: if the first build installs with an older pnpm and fails, add the environment variable `ENABLE_EXPERIMENTAL_COREPACK=1` (all environments) and redeploy.
3. Before the first deploy, under Environment Variables, add: `SITE_MODE` = `holding` for Production; `SITE_MODE` = `live` and `ALLOW_DRAFTS` = `1` for Preview.
4. Deploy. Every branch now gets a preview link showing the full site.
5. Settings → Deployment Protection: check that Vercel Authentication covers preview deployments, so previews stay private. Vercel also keeps previews out of search engines.
6. Analytics tab → Enable Web Analytics (free tier). It counts visits without cookies, so no cookie banner is needed.
7. Do not add `longswellpartners.com` to the project yet. That is ticket #4, done with Rick. Do not touch the domain's mail DNS records.

No new paid account or paid feature is needed.

### 3. When the appointment schedule exists (ticket #12)

Set `BOOKING_URL` to its public booking page, for Production and Preview, and redeploy. The Book a call page then embeds it, with a direct link and the email under it.

## Launch review and launch (tickets #12 and #13)

1. Replace every `[Draft]` line, or approve it by removing `draft(...)`. `pnpm launch-check` passes when none is left.
2. In CI, remove `continue-on-error` from the "Launch readiness" step.
3. Run `pnpm share-images` and commit the images.
4. On 4 January 2027: set Production `SITE_MODE` to `live` and redeploy. To go back, set it to `holding` and redeploy.
