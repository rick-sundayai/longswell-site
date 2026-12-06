import assert from "node:assert/strict";
import { test } from "node:test";
import { findProblems } from "../../scripts/guard.mjs";

const page = (body) => [{ path: "out/index.html", html: `<html><body><main>${body}</main></body></html>` }];

test("clean pages pass", () => {
  assert.deepEqual(findProblems(page("<p>Your AI partners for the long ride.</p>"), {}), []);
});

test("draft copy fails, unless drafts are allowed", () => {
  const files = page("<p>[Draft] Start with a conversation.</p>");
  assert.equal(findProblems(files, {}).length, 1);
  assert.match(findProblems(files, {})[0], /draft/i);
  assert.deepEqual(findProblems(files, { ALLOW_DRAFTS: "1" }), []);
});

test("fixture content fails, unless this is a fixture build", () => {
  const files = page("<p>[Fixture] A test quote</p>");
  assert.equal(findProblems(files, { ALLOW_DRAFTS: "1" }).length, 1);
  assert.deepEqual(findProblems(files, { CONTENT_FIXTURE: "complete" }), []);
});

test("the employer's name always fails, drafts allowed or not", () => {
  const files = page("<p>Rick works at Kleinanzeigen.</p>");
  assert.equal(findProblems(files, { ALLOW_DRAFTS: "1" }).length, 1);
});

test("a Bench member called partner or co-founder fails", () => {
  for (const sentence of [
    "Jaerene is our partner.",
    "Jaerene, co-founder of the firm.",
    "Our cofounder Jaerene runs TTI.",
    "Jaerene is an owner of Long Swell.",
  ]) {
    assert.equal(findProblems(page(`<p>${sentence}</p>`), {}).length, 1, sentence);
  }
});

test("'partners' in the firm's name or the promise is fine", () => {
  const files = page("<p>Long Swell Partners. Your AI partners for the long ride. Jaerene is on the Bench.</p>");
  assert.deepEqual(findProblems(files, {}), []);
});

test("the firm is never described as an operations firm", () => {
  assert.equal(findProblems(page("<p>An AI operations firm.</p>"), {}).length, 1);
});

test("scripts and styles are not read as page text", () => {
  const files = page('<script>var x="[Draft] in code"</script><style>.k::after{content:"Kleinanzeigen"}</style><p>ok</p>');
  assert.deepEqual(findProblems(files, {}), []);
});

test("metadata is read: a draft in a page description fails", () => {
  const files = [{ path: "out/a.html", html: '<html><head><meta name="description" content="[Draft] A page."></head><body></body></html>' }];
  assert.equal(findProblems(files, {}).length, 1);
});
