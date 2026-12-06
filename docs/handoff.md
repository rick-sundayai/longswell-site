# Handoff: build the Long Swell Partners website

> Snapshot of 6 December 2026, kept as written. Since then Rick has approved the spec as a whole (6 December), and ticket #2 (repo, docs, merge gate) is built. Where this file says no code exists or approval is pending, that is out of date. The spec and the GitHub issues are current.

Date: 6 December 2026
From: a Claude chat session with Rick (Richard Love), Founder of Long Swell Partners
For: Claude Code, working in the `longswell-site` repo

## Read this first

- The design is finished and written up in the spec that comes with this handoff: `2026-12-06-longswell-site-design.md`. The spec is the source of truth. This handoff adds the state of the world, the constraints and the order of work.
- **No site code exists yet.** The next step is an implementation plan (tickets), not code. Rick reviews the plan before anything is built.
- Rick reviewed the spec and left two comments, both applied. He has not said the word "approved". Confirm with him in one line before planning.
- Rick prefers clarifying questions before building. He answers briefly and decisively. When he defers, state your pick instead of listing options.
- Rick has built many sites technically. His gap is marketing and conversion, so explain those choices and not the Next.js ones.

## What the site is

A five-page marketing site for Long Swell Partners, a consulting-led AI firm for US small and mid-sized businesses (roughly 5 to 200 staff). Florida LLC, effective 1 January 2027.

The site has one job: get an owner to book a free intro call. It earns that by being honest, not salesy: printed prices, saying plainly when AI is not right for a business yet, and telling clients they own what is built.

## First tasks in the repo

1. Save the spec as `docs/superpowers/specs/2026-12-06-longswell-site-design.md` and commit it.
2. Save this handoff as `docs/handoff.md` and commit it.
3. Confirm spec approval with Rick, then write the implementation plan.

## Accounts and infrastructure

| Item | State |
| --- | --- |
| Repo | `https://github.com/rick-sundayai/longswell-site`, created by Rick, empty. The chat session could not access it, so nothing has been pushed |
| Hosting | Vercel. Team ID `team_RgZPAULrXIJFj3MpapgZyiSx` ("Rick Love's projects"). No project created yet |
| Domains | `longswellpartners.com` (main) and `longswellpartners.app`, both bought through Vercel, DNS hosted at Vercel |
| Later | In January the repo and Vercel project transfer to Long Swell's own GitHub organisation and Vercel team. Avoid anything that makes a transfer harder |

### DNS records on longswellpartners.com: do not change or remove

These were added on 6 December and email depends on them.

| Type | Name | Value | Purpose |
| --- | --- | --- | --- |
| TXT | root | `google-site-verification=6YNhAPAOrRe-TSJtFYkDkbplUf0xRB-q1lQMG_O4jv8` | Google Workspace ownership |
| MX | root | `smtp.google.com.` priority 1 | Incoming mail to Gmail |
| TXT | root | `v=spf1 include:_spf.google.com ~all` | SPF |
| TXT | `google._domainkey` | DKIM key (starts `v=DKIM1;k=rsa;p=MIIB...`) | DKIM signing |
| TXT | `_dmarc` | `v=DMARC1; p=none` | DMARC, monitoring only |

The root and wildcard ALIAS records and the CAA records are managed by Vercel. Leave them alone.

### Email and Workspace

- No separate Long Swell Workspace. `longswellpartners.com` is a verified secondary domain on Rick's existing `sundayaiwork.com` Google Workspace. Changing the primary domain was not available for the account.
- Rick's address is `richard@longswellpartners.com` (not `rick@`).
- SPF, DKIM and DMARC all pass. A first test to Outlook landed in Junk on reputation alone, because the domain is new. Getting the holding page live helps, since his email signature links to the domain.
- The public address on the site is `hello@longswellpartners.com`, decided 6 December. It delivers to Rick's inbox. Do not print `richard@` on the site. Keep the address in one content file so it changes in one place.

## Timeline

| When | What |
| --- | --- |
| As soon as possible in December | Holding page live on `longswellpartners.com` |
| December | Build the five pages. Review on Vercel preview links |
| Monday 4 January 2027 | Full site goes live |

Do not make the full site public before 4 January. The LLC is not effective until 1 January, and the firm must not offer services before then.

## Build decisions already made

- Next.js (App Router), TypeScript, Tailwind. All pages pre-built as static. No database, no server code, no logins.
- Content lives in the repo in `content/`, separate from components. Prices are written once and read everywhere they appear.
- One environment setting switches the public domain between "holding page only" and "full site". Suggested name: `SITE_MODE` with values `holding` and `live`. Launch is a settings change.
- Fonts are stored in the repo (Bricolage Grotesque, Figtree, IBM Plex Mono). Do not load them from Google.
- Vercel Analytics for visitor counts. No cookie banner.
- Booking: Google Calendar appointment schedule embedded on the Book a call page, with a direct link and the email address as the fallback. Rick has not created the schedule yet, so build the page to take the booking URL from one setting.
- `longswellpartners.app` and `www` redirect to `longswellpartners.com`.
- Left out on purpose: articles, contact form, content dashboard, any backend.

## Pages

Home, Services and pricing, Work, About, Book a call, plus the holding page. Section 4 of the spec has the content of each.

Every "Book a free intro call" button goes to the Book a call page, not straight to Google.

## Prices as printed

| Offer | Printed price |
| --- | --- |
| AI Readiness Assessment | $2,500 flat. 2 to 3 weeks. The client keeps the full Work Map of their main processes and a phased AI Roadmap |
| Pilot | from $4,500. One workflow, built in 3 weeks, with 1 revision round and 30 days of fixes after handover. The price steps with the number of systems the workflow connects to: $4,500 for one, $6,000 for two, $7,500 for three. More than three systems is a project from a roadmap, not a Pilot. The client keeps a Work Map of that one workflow and a Next Steps page |
| Projects from your roadmap | Priced from findings |
| Care Plan (optional) | from $250 / month. Month to month, cancel any time |

Credit rule: the Assessment fee is credited in full toward a project of $7,500 or more signed within 60 days. No credit on smaller builds. The rule is about the amount, not the name of the build: a three-system Pilot at $7,500 earns the credit, so it costs $5,000 net after an Assessment. One- and two-system Pilots do not. The pricing page says so in one line.

## Visual direction

The approved look is "Night chart", variant D of the prototype at https://claude.ai/artifact/GJXr4wZ99srsod8m9LdHhG. Ask Rick to save that page's HTML into the repo as `docs/reference/prototype.html` so you can read it. It is a throwaway prototype: take the look and the copy from it, not the code.

**Colour**
- Background `#14222A`. Dividers `#2C3F49`.
- Headings `#E9EFF1`. Body `#B9C8CE`. Lede text `#CFDADF`. Labels `#8FA3AC`.
- Coral `#F27A62`, only for the main button, the first stop on the course, and focus rings. Button text on coral is `#1A1210`.

**Type**
- Headings: Bricolage Grotesque. Hero is weight 700, size `clamp(44px, 7.6vw, 108px)`, line height 0.98, letter spacing -0.035em, max width about 11 characters. Section headings are weight 600, `clamp(28px, 3.6vw, 44px)`.
- Body: Figtree, 16px, line height 1.6. Lede 20px.
- Labels, prices and coordinates: IBM Plex Mono, about 12.5px for labels and 19px for prices, with tabular numbers.

**Layout**
- Content width 1120px with 28px side padding. Sections have 88px vertical padding and a hairline divider.
- Main button is pill-shaped, weight 600, padding 15px by 24px.
- Wordmark: "LONG SWELL PARTNERS", Bricolage Grotesque 700, 17px, uppercase, letter spacing 0.14em. There is no logo mark.
- Header carries the mono line `26.46°N 80.07°W · Delray Beach, Florida`.

**Chart background**
- Nine wavy depth-contour lines across the top section, every third one slightly heavier, in off-white at low opacity (roughly 12% to 21%), with about 34 small sounding numbers scattered over the right-hand 60% in mono type.
- Build it as one fixed SVG, not a script-drawn canvas, so every visitor sees the same chart.
- Top section of each page only. Never behind long text.

**The course**
- A dashed vertical line (1.5px, `#5B717C`) with a round 13px waypoint at each stop. The first waypoint is filled coral. The others are outlined in off-white.
- Each stop has a heading and one or two sentences on the left and the price in mono on the right. On phones the price drops below the text.

**Accessibility**
- WCAG AA contrast. One-column layout on phones. Motion minimal and off under `prefers-reduced-motion`. Visible focus rings.

## Approved homepage copy

Use this as the starting copy. Two corrections to the prototype are already applied here.

- Label: AI for the day-to-day running of your business (on trial since 6 December; Rick is not yet convinced "operations" is the business model, so review this on the preview link)
- Headline: Your AI partners for the long ride.
- Lede: We find the AI wins hiding in work you already do. We take soundings first, then chart a course you can follow at your own pace.
- Button: Book a free intro call
- Beside the button: 20 to 30 minutes · with Rick · no pitch

**The course** — heading: Two ways in. Every price on the page.
- AI Readiness Assessment — We map your main processes and score where AI will pay off. You keep the full Work Map of how your team works, and your AI Roadmap, a phased plan you own. — $2,500 flat
- Pilot — Already know what you need? One workflow, built and handed over. You keep a Work Map of that workflow and a Next Steps page showing what else we saw. — from $4,500
- Projects from your roadmap — Scoped one at a time. Your assessment fee is credited in full toward any project of $7,500 or more signed within 60 days. — Priced from findings
- Care Plan, if you want it — Monitoring and fixes after handover. Month to month. Cancel any time. — from $250 / month

**How we work** — heading: You own everything we build, and you decide what comes next.
- It runs in your accounts — Tools, data and logins are yours from day one. If we part ways, nothing stops working.
- Sometimes the answer is not yet — If AI isn't right for your business right now, the assessment will say so plainly.
- No required retainer — Some clients come back for the next phase. Others take the tools and go. Both are fine.

**Work** — heading: Built, and in daily use.
- SalesPro and RecruiterPro, for TTI — A sales CRM and a recruiting tool that TTI's team works in every day. (The sentence disclosing the relationship is waiting on wording from Jaerene. See open items.)

**What we could build for you** — removed on 6 December. The three examples were too granular. The site lists no example tools. What replaces them, if anything, waits on positioning.

The Pilot terms were confirmed on 6 December, so the pricing page prints them in full, including the three price steps. The homepage keeps the short "from $4,500".

## Rules for copy

- Voice: a calm, plain-spoken guide. No hype, no urgency, no invented statistics.
- Plain names lead: "AI Readiness Assessment", "AI Roadmap", "Work Map", "Pilot", "Next Steps". The words soundings, chart and bearings are colour in sentences only, never offer names or menu labels. No surf slang.
- Never name or describe the tools Rick built for his employer, Kleinanzeigen. His role there is one line on the About page. The site lists no example tools.
- TTI is named, and the relationship is stated plainly: Rick was once an employee of TTI. Later, as an outside consultant and before Long Swell existed, he built SalesPro and RecruiterPro for TTI together with Jaerene, who owns TTI and is now on the Bench. Jaerene is not an owner of Long Swell. Do not describe her as a partner or co-founder.
- Publish only result numbers Rick confirms. If none are ready at launch, the Work page launches without numbers.
- Rick's title is Founder.
- Calls booked through the site are with Rick. Jaerene takes an intro call only for a lead she generated, arranged outside the site.

## Testing required

- Clean build with no type or lint errors, enforced before merge.
- Playwright: each page loads, the header button reaches Book a call, no broken internal links.
- A content test that every printed price comes from the single prices file.
- Lighthouse 90 or above for performance, accessibility and SEO on each page.
- Each page has its own title, description and share image. The full site has a sitemap.

## Suggested order of work

1. Project setup, the `SITE_MODE` switch, and the holding page. Deploy it to `longswellpartners.com`.
2. Design tokens, fonts, chart background, header, footer, button.
3. Homepage, including the course component.
4. Services and pricing, Work, About, Book a call.
5. Tests, metadata, share images, redirects.
6. Review on preview with Rick. Launch checklist for 4 January (spec section 10).

The holding page is one screen in the Night chart look: wordmark, the headline, the sentence "Long Swell Partners helps small and mid-sized businesses find where AI can take work off their team's hands.", "Opening January 2027", and the contact email as a plain line. No form, no booking, no prices, no offer names and no invitation to start work.

## Open items that block copy, not the build

Build with clearly marked draft copy where these apply, and list them for Rick.

- Positioning, parked on 6 December: what Long Swell is and which jobs it would turn down. Rick is researching this separately. Do not describe the firm as an "operations" firm until it is settled.
- Jaerene's sign-off on naming TTI, the relationship wording, result numbers and a quote.
- Whether TTI result numbers exist or must be pulled from SalesPro and RecruiterPro data.
- Jaerene's title on the About page. For now, name and company only.
- The Book a call page promises "Usually within three working days". Rick still has to choose the weekly time windows that keep that promise.
- The Google appointment schedule does not exist yet. If the Workspace plan lacks a needed feature, Cal.com replaces the embed.

## Do not

- Change or delete the mail DNS records.
- Make the full site public before 4 January 2027.
- Add a backend, a form service, a CMS or an articles section.
- Invent testimonials, client names, numbers or logos.
- Create a second Google Workspace or any new paid account without asking Rick.
