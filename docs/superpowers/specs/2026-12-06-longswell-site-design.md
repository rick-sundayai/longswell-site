# Long Swell Partners website: design spec

Date: 6 December 2026
Status: Design approved by Rick section by section. Amended on 6 December in a grilling session (button wording, the Bench, TTI wording, Work Map, Pilot terms, credit rule, public email, holding page sentence, booking promise, measurement). Positioning is parked. Approved by Rick as a whole on 6 December 2026.

Related docs: `claude/brand-language.md`, `claude/brand-debrief.md`, `claude/pilot-offer-handoff.md`.
Approved visual prototype: https://claude.ai/artifact/GJXr4wZ99srsod8m9LdHhG (variant D, "Night chart").

## 1. Purpose

The site has one job: move a small-business owner to book a free intro call. Every page is judged by whether it helps that happen.

It does this by being honest, not salesy: prices are printed, the site says plainly when AI is not right for a business yet, and the client is told they own what gets built.

Audience: owners and managers of US businesses with roughly 5 to 200 staff (trades, e-commerce, recruiting, insurance, cafés, professional services).

## 2. Decisions made in this session

| Topic | Decision |
| --- | --- |
| Main button | "Book a free intro call" leads to booking a free intro call |
| Launch pages | Home, Services and pricing, Work, About, Book a call |
| Code location | Its own repo, not the three-site monorepo |
| Booking tool | Google Calendar appointment schedules. Site bookings are with Rick. Jaerene takes calls only for leads she generated |
| Timing | Holding page live in December. Full site live Monday, 4 January 2027 |
| Case study | TTI named, with real numbers, subject to Jaerene's sign-off |
| Build approach | Next.js, pre-built static pages, content kept in the repo |
| Accounts | Start in Rick's existing GitHub and Vercel accounts. Transfer to the Long Swell organisation and team in January |
| Workspace | No second Workspace. longswellpartners.com is a verified secondary domain on the existing sundayaiwork.com Workspace (the primary domain could not be switched). Rick's user is now richard@longswellpartners.com. Mail records (MX, SPF, DKIM, DMARC) are set in Vercel DNS. Done 6 December |
| Logo | Launch with the wordmark. A logo mark is separate, later work |
| Pilot terms | Confirmed 6 December. One workflow, built in 3 weeks, with 1 revision round and 30 days of fixes after handover. The price steps with the number of systems the workflow connects to: $4,500 for one, $6,000 for two, $7,500 for three. More than three systems is a project from a roadmap, not a Pilot. |
| Public email | `hello@longswellpartners.com` on every page, including the holding page. It delivers to Rick's inbox, and replies come from `richard@`. Rick's own address is not printed on the site |

## 3. Architecture

**Repo and hosting**
- New repo `longswell-site`. Next.js (App Router), TypeScript, Tailwind.
- Deployed on Vercel. Every page is pre-built at deploy time. No database, no server code, no logins.
- `longswellpartners.com` is the main address. `longswellpartners.app` and `www` redirect to it.

**How changes go live**
- Every branch gets a private Vercel preview link for review.
- Merging to `main` publishes.
- One environment setting chooses between "holding page only" and "full site" on the public domain. Launch is a settings change, not a code release, and can be reversed in under a minute.

**Structure**
- `content/`: everything a visitor reads. One file each for offers and prices, the case study, the use-case examples, and people. Prices are written once and read by every page that shows them.
- `components/`: chart background, course section, offer card, button, header, footer.
- `app/`: the five pages plus the holding page. Pages arrange components and pass them content, and hold no copy of their own.

**Dependencies**
- Google appointment schedules (booking embed).
- Vercel Analytics (visitor counts, no cookie banner needed).
- Fonts stored in the repo, not loaded from Google.

**Left out on purpose**
- Articles, a contact form, a content dashboard, anything needing a backend. Each can be added later without restructuring. Articles would arrive as Markdown files written by Rick's post automation and reviewed by pull request.

## 4. Pages and content

Every page has a header with the main button and a footer with the address, email and the ownership line.

### Home
1. The promise "Your AI partners for the long ride", a one-line description, the button, and beside it "20 to 30 minutes · with Rick · no pitch". The $2,500 price is printed on the first stop of the course, not beside the button.
2. The course: four stops with prices (see section 5).
3. How we work: "You own everything we build, and you decide what comes next", with three points: it runs in your accounts; sometimes the answer is not yet; no required retainer.
4. Work: a short TTI summary linking to the Work page.
5. (Removed on 6 December.) The "What we could build for you" examples are dropped as too granular. The site lists no example tools. What replaces them, if anything, waits on the positioning open item. No Kleinanzeigen tools are named or described anywhere.
6. A closing invitation to book.

### Services and pricing
- One block per offer: who it is for, what happens, what you get, how long, the price, what is not included.
- The credit rule stated once, in a sentence.
- Five or six short questions an owner would ask, for example "What if AI isn't right for us?" and "Who owns what you build?"

### Work
The TTI case study, covering SalesPro and RecruiterPro:
- The relationship in plain words, in this order: Rick was once an employee of TTI. Later, as an outside consultant and before Long Swell existed, he built SalesPro and RecruiterPro for TTI together with Jaerene, who owns TTI. Jaerene is now on the Bench. The page presents this as the founder's track record, not as a Long Swell client engagement.
- The problem, what was built, how it is used daily, results, and a quote from Jaerene.
- Only numbers Rick can stand behind.

### About
- Rick, with one line on his current role.
- Jaerene: shown as a member of the Bench, with name and company only for now.
- How the Bench works (see the glossary in section 14).
- Why the firm is called Long Swell.

### Book a call
- What the call is: 20 to 30 minutes, free, with Rick, no pitch.
- The embedded calendar.
- An email address for people who would rather write.

## 5. Offers and prices as printed

| Stop on the course | Printed price | Notes |
| --- | --- | --- |
| AI Readiness Assessment | $2,500 flat | 2 to 3 weeks. The client keeps the full Work Map of their main processes and a phased AI Roadmap |
| Pilot | from $4,500 | One workflow, built in 3 weeks, with 1 revision round and 30 days of fixes after handover. The price steps with the number of systems the workflow connects to: $4,500 for one, $6,000 for two, $7,500 for three. More than three systems is a project from a roadmap, not a Pilot. The steps are printed on the pricing page so an owner can work out their own price. The client keeps a Work Map of that one workflow and a Next Steps page |
| Projects from your roadmap | Priced from findings | Scoped one at a time |
| Care Plan (optional) | from $250 / month | Month to month, cancel any time |

Credit rule: the Assessment fee is credited in full toward a project of $7,500 or more signed within 60 days. No credit on smaller builds. The rule is about the amount, not the name of the build: a three-system Pilot at $7,500 earns the credit, so it costs $5,000 net after an Assessment. One- and two-system Pilots do not. The pricing page says so in one line.

Two corrections to the prototype's copy:
- The Pilot price changes from "$4,500 to $7,500" to "from $4,500".
- "TTI's owner, Jaerene, now works alongside us" becomes a plainer disclosure, in wording she approves.

Nautical words (soundings, chart, bearings) appear only as colour in copy. They are never offer names or navigation labels.

## 6. Visual system

Taken from prototype variant D.

**Colour**
- Background: deep slate `#14222A`. Dividers: `#2C3F49`.
- Text: off-white `#E9EFF1` for headings, grey-blue `#B9C8CE` for body, `#8FA3AC` for labels.
- Coral `#F27A62` only for the main button, the first stop on the course, and keyboard focus rings.

**Type**
- Headings: Bricolage Grotesque, heavy and tight.
- Body: Figtree.
- Labels, prices, coordinates: IBM Plex Mono.

**Chart background**
- Depth contours and sounding numbers behind the top section of each page only, never behind long text.
- A fixed image (SVG), not drawn by script, so every visitor sees the same chart.

**Recurring pieces**
- The course: a dashed line with waypoints. Used for the offers on Home and for the assessment steps on the pricing page.
- Small mono labels above section headings.
- One pill-shaped button style with the same wording site-wide.
- The Delray Beach coordinates line in the header.
- Wordmark: "LONG SWELL PARTNERS" in spaced capitals.

**Accessibility and phones**
- Text contrast meets WCAG AA.
- One-column layout on phones, with the button reachable in the header.
- Minimal motion, switched off when the visitor's device asks for reduced motion.

**Out of scope:** the pale chart-paper variant for proposals, invoices and the roadmap document.

## 7. Booking

- Google appointment schedule embedded on the Book a call page. Bookings land in Rick's Long Swell calendar with a Meet link. Google sends the confirmation and reminder.
- Calls booked through the site are always with Rick. Jaerene takes an intro call only for a lead she has generated herself, and she arranges those directly, outside the site's calendar.
- Booking form fields: name, business, "What's taking up too much of your team's time?", and an optional "How did you hear about us?"
- Availability set in US Eastern time. Slots display in the visitor's time zone.
- The Book a call page promises "Usually within three working days". Rick opens a fixed set of weekly slots around his job, enough that one is always free within three working days.
- Every "Book a free intro call" button goes to the Book a call page, not directly to Google.
- If the embed fails to load, the page shows a direct link to the Google booking page and the email address.
- The calendar cannot be restyled. It appears as a framed light panel on the dark page.

## 8. Holding page

- Live in December on `longswellpartners.com`.
- One screen in the Night chart look: the wordmark, the promise, the sentence "Long Swell Partners helps small and mid-sized businesses find where AI can take work off their team's hands.", then "Opening January 2027", and the public contact address, `hello@longswellpartners.com`.
- No form and no booking. No prices, no offer names and no invitation to start work, because the firm must not offer services before 1 January. The email address is a plain contact line.
- The sentence is neutral on purpose, so it holds whatever the positioning open item decides.
- Tells search engines the site exists.
- Replaced by the full site on 4 January through the setting in section 3.

## 9. Testing

**Automatic, on every change**
- Clean build with no type or lint errors. A failing change cannot merge.
- Playwright browser tests: each of the five pages loads, the header button leads to Book a call, and no internal link is broken.
- A content test that prices shown on any page come from the single prices file.
- Lighthouse scores of 90 or above for speed, accessibility and search basics on each page.

**By a person, on the preview link**
- Rick reads every page on a phone and a laptop.
- Jaerene approves in writing: naming TTI, the relationship wording, and any numbers and quote.
- Rick makes a real test booking and checks the calendar entry and confirmation email.

**Search and sharing**
- Each page has its own title, description and share image.
- The full site includes a sitemap.

**Measuring the one job, once a month**
- Three numbers: visitors to the homepage, visitors to the Book a call page (both from Vercel Analytics), and bookings counted from Rick's calendar.
- Homepage to Book a call shows whether the site persuades. Book a call to bookings shows whether the booking page and the open slots convert.
- No extra tools. The optional "How did you hear about us?" answer shows where people came from.

## 10. Launch, Monday 4 January 2027

1. Confirm the appointment schedule is live and the test booking worked.
2. Switch the setting from holding page to full site.
3. Check the live domain, the `.app` and `www` redirects, and one booking from the public address.
4. If anything is wrong, switch the setting back.

## 11. December order of work

1. Workspace: done on 6 December (see decisions table). Repo and Vercel project.
2. Holding page live.
3. Shared components and the homepage.
4. The other four pages.
5. TTI numbers and Jaerene's sign-off, running alongside from the start.
6. Review on the preview link and fixes.
7. January: transfer the repo and Vercel project to the Long Swell accounts.

## 12. Fallbacks

- If TTI numbers are not ready by launch, the Work page launches named, without numbers. Numbers are added when measured.
- If the Workspace plan lacks a booking feature that is needed, Cal.com replaces the embed. Nothing else on the site changes.

## 13. Open items (not blocking the build, blocking some copy)

- Positioning, parked on 6 December: what Long Swell is, and which jobs it would turn down. Candidates are "AI applied to work you already do", an operations specialist, or a custom builder with AI optional. Rick is researching this in a separate session. Until it is settled, the opening label is on trial, the word "operations" is not used as the firm's description, and the lede, the pricing page questions and the About page wait on it.
- Jaerene's sign-off on naming TTI, the relationship wording, the numbers and a quote.
- Whether TTI result numbers exist today or must be pulled from SalesPro and RecruiterPro data.
- Jaerene's title on the About page.
- Which weekly time windows Rick opens for intro calls, so the three-working-day promise holds. Needed when the appointment schedule is created.
- Jaerene takes an intro call only when she has generated the lead. Calls booked through the site are with Rick.
- Whether the existing Workspace plan includes the appointment schedule features needed. Check with a test booking once the domain switch is done, and confirm the confirmation email comes from the longswellpartners.com address.
- The November plan kept the lab (Sunday AI Work) and Long Swell in separate Workspaces. They now share one account, so lab files and company files need separate shared drives or folders, and the January separation runbook needs updating to match.

## 14. Glossary

Move these to `CONTEXT.md` in the `longswell-site` repo when it is set up.

### The Bench

Independent specialists Rick knows and has vetted, brought in for a project when it needs a skill he does not cover. Jaerene is on the Bench.

**Invariants:**
- Bench members are contractors, not employees or owners of Long Swell.
- Rick stays the client's single contact and is responsible for the work.
- A Bench member is never described as a partner or co-founder.
- The site describes people as they stand on the day a visitor reads it. Planned future roles, such as Jaerene becoming an owner, appear nowhere until they are true. On calls she takes herself, she says she works with Long Swell or is on its Bench.

### Work Map

A picture of how work really flows through a team, which the client keeps. Its size matches the offer: a Pilot leaves a Work Map of the one workflow it touched, and an Assessment leaves the full Work Map of the team's main processes.

**Distinguishes from:** AI Roadmap — the phased plan of what to build and when, which only the Assessment produces. Next Steps — the Pilot's short note on what else was seen.

**Invariants:**
- A Pilot's Work Map covers one workflow only. Mapping the whole team is Assessment work.
- The client owns their Work Map, like everything else that is built.
- "Work Map" is a plain name and is always written this way.
