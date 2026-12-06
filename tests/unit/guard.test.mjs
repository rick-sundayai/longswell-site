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

test("scripts and styles are not read as sentences for the wording checks", () => {
  const files = page('<script>var x="Jaerene is our partner. An AI operations firm."</script><style>.k{}</style><p>ok</p>');
  assert.deepEqual(findProblems(files, {}), []);
});

test("metadata is read: a draft in a page description fails", () => {
  const files = [{ path: "out/a.html", html: '<html><head><meta name="description" content="[Draft] A page."></head><body></body></html>' }];
  assert.equal(findProblems(files, {}).length, 1);
});

test("draft copy hidden in page data fails too, not only visible text", () => {
  const inScript = [{ path: "out/index.html", html: `<html><body><main><p>Hi</p></main><script>self.__next_f.push([1,"[Draft] Start with a conversation."])</script></body></html>` }];
  assert.equal(findProblems(inScript, {}).length, 1);
  const dataFile = [{ path: "out/services.txt", html: `1:["$","p",null,{"children":"[Draft] Every offer, every price."}]` }];
  assert.equal(findProblems(dataFile, {}).length, 1);
  assert.deepEqual(findProblems(dataFile, { ALLOW_DRAFTS: "1" }), []);
});

test("the employer's name hidden in page data fails", () => {
  const files = [{ path: "out/about.txt", html: `1:["$","p",null,{"children":"Rick works at Kleinanzeigen."}]` }];
  assert.equal(findProblems(files, { ALLOW_DRAFTS: "1" }).length, 1);
});
