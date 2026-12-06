// Build guard. Runs after `next build` (see the "build" script) and reads every page
// and page-data file in out/. It fails the build, so nothing unsafe can be deployed, when a page has:
//
//   - draft copy ("[Draft]"), unless ALLOW_DRAFTS=1. Previews and CI set it until
//     launch review; Production never does, so the full site cannot launch with drafts.
//   - test fixture content ("[Fixture]"), unless CONTENT_FIXTURE is set (test builds only).
//   - the name of Rick's employer, which never appears on the site.
//   - a Bench member called a partner, co-founder or owner of Long Swell.
//   - "operations" describing the firm (parked with the positioning decision).
//
// New pages are checked without extra work: the guard reads whatever the build produced.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const BENCH = ["Jaerene"];

const decode = (s) =>
  s
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");

/** What a visitor or a search engine reads: visible text plus content, alt and title attributes. */
export function readableText(html) {
  const cleaned = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ");
  const attributes = [...cleaned.matchAll(/\b(?:content|alt|title|aria-label)="([^"]*)"/g)].map((m) => m[1]);
  const text = cleaned.replace(/<[^>]+>/g, "\n");
  return decode([...attributes, text].join("\n"));
}

export function findProblems(files, env) {
  const problems = [];
  for (const { path, html } of files) {
    const text = readableText(html);
    const report = (why) => problems.push(`${path}: ${why}`);

    // Markers are checked in the raw file, not only the readable text: page data inside
    // scripts and the .txt files Next.js writes are public too.
    if (!env.ALLOW_DRAFTS && html.includes("[Draft]")) {
      report("draft copy is still on the page (set ALLOW_DRAFTS=1 only for previews)");
    }
    if (!env.CONTENT_FIXTURE && html.includes("[Fixture]")) {
      report("test fixture content is on the page");
    }
    if (/kleinanzeigen/i.test(html)) {
      report("names Rick's employer");
    }
    if (/\boperations\s+(firm|company|consultancy|partner|specialists?)\b/i.test(text) || /\bAI operations\b/i.test(text)) {
      report('describes the firm with the word "operations"');
    }
    const sentences = text.split(/(?<=[.!?])\s+|\n+/);
    for (const sentence of sentences) {
      if (!BENCH.some((name) => sentence.includes(name))) continue;
      if (/\bpartner\b|\bco-?founder\b|\bowner of Long Swell\b/i.test(sentence)) {
        report(`a Bench member is described as a partner, co-founder or owner: "${sentence.trim()}"`);
      }
    }
  }
  return problems;
}

/** Every page and page-data file the build serves (scripts in _next/ hold no copy). */
function servedFiles(dir) {
  return readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((f) => /\.(html|txt)$/.test(f) && !f.replace(/\\/g, "/").startsWith("_next/"))
    .map((f) => join(dir, f));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = process.argv[2] ?? "out";
  const files = servedFiles(dir).map((path) => ({ path, html: readFileSync(path, "utf8") }));
  const problems = findProblems(files, process.env);
  if (problems.length > 0) {
    console.error(`Build guard: ${problems.length} problem(s) in ${dir}/\n`);
    for (const problem of problems) console.error(`  - ${problem}`);
    process.exit(1);
  }
  console.log(`Build guard: ${files.length} files checked, all clean.`);
}
