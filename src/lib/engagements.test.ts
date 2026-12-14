import { test } from "node:test";
import assert from "node:assert/strict";
import { ENGAGEMENTS, RELATIONSHIP_LABELS, publishedEngagements } from "./engagements.ts";

const EXPECTED_SLUGS = [
  "ai-training-in-icsi",
  "ai-training-in-landmark-group",
  "ai-training-in-bank-of-tanzania",
  "ai-training-in-ministry-of-finance-tanzania",
  "ai-training-in-tata-digital",
  "ai-training-in-ieee",
  "ai-training-in-iferp",
  "ai-training-in-growth-school",
  "ai-training-in-bank-of-sudan",
];

test("has the nine documented engagements at the agreed URLs", () => {
  assert.deepEqual(
    ENGAGEMENTS.map((e) => e.slug),
    EXPECTED_SLUGS,
  );
});

test("every engagement has unique SEO copy and a known relationship type", () => {
  const titles = new Set(ENGAGEMENTS.map((e) => e.seoTitle));
  const descriptions = new Set(ENGAGEMENTS.map((e) => e.metaDescription));
  const headlines = new Set(ENGAGEMENTS.map((e) => e.headline));
  assert.equal(titles.size, 9);
  assert.equal(descriptions.size, 9);
  assert.equal(headlines.size, 9);
  for (const e of ENGAGEMENTS) {
    assert.ok(RELATIONSHIP_LABELS[e.relationship], e.slug);
    assert.ok(e.seoTitle.endsWith("| Ambesh Kumar Tiwari"), e.slug);
    assert.ok(e.body.length > 0 && e.highlights.length > 0, e.slug);
  }
});

test("keeps internal notes and excluded claims out of public data", () => {
  const publicText = JSON.stringify(ENGAGEMENTS);
  for (const forbidden of [
    /internal/i,
    /evidence checklist/i,
    /do not (claim|publish)/i,
    /highest-rated/i,
    /preferred[- ]trainer/i,
    /\bISB\b/,
    /\bEDII\b/,
    /1\/10/,
  ]) {
    assert.doesNotMatch(publicText, forbidden);
  }
});

test("labels delivery accurately for partner-led and team engagements", () => {
  const by = Object.fromEntries(ENGAGEMENTS.map((e) => [e.slug, e]));
  assert.equal(by["ai-training-in-tata-digital"].relationship, "team");
  for (const s of ["ai-training-in-landmark-group", "ai-training-in-bank-of-tanzania", "ai-training-in-bank-of-sudan"]) {
    assert.equal(by[s].relationship, "partner");
    assert.ok(by[s].deliveryPartner, `${s} names its delivery partner`);
  }
});

test("nothing is published until the owner approves it", () => {
  assert.equal(publishedEngagements().length, ENGAGEMENTS.filter((e) => e.published).length);
});
