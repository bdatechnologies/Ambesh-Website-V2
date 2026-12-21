import { test } from "node:test";
import assert from "node:assert/strict";
import {
  resolveTouch,
  mergeAttribution,
  describeAttribution,
  sanitizeAttribution,
  tagVentureLink,
  pageSlug,
  type Touch,
} from "./attribution.ts";

const NOW = new Date("2026-12-21T10:00:00Z");
const HOST = "ambesh.com";

test("UTM parameters win and are lowercased", () => {
  const t = resolveTouch(
    "https://ambesh.com/training?utm_source=LinkedIn&utm_medium=social&utm_campaign=Dec-Post&utm_content=carousel",
    "https://www.linkedin.com/",
    HOST,
    NOW,
  );
  assert.deepEqual(t, {
    source: "linkedin",
    medium: "social",
    campaign: "dec-post",
    term: undefined,
    content: "carousel",
    landingPage: "/training?utm_source=LinkedIn&utm_medium=social&utm_campaign=Dec-Post&utm_content=carousel",
    referrer: "https://www.linkedin.com/",
    at: NOW.toISOString(),
  });
});

test("a campaign without a source falls back to the referrer", () => {
  const t = resolveTouch("https://ambesh.com/?utm_campaign=webinar", "https://lnkd.in/abc", HOST, NOW);
  assert.equal(t?.source, "linkedin");
  assert.equal(t?.medium, "(not set)");
  assert.equal(t?.campaign, "webinar");
});

test("ad click ids are recognised", () => {
  assert.deepEqual(
    [resolveTouch("https://ambesh.com/?gclid=x", "", HOST, NOW)?.source, resolveTouch("https://ambesh.com/?gclid=x", "", HOST, NOW)?.medium],
    ["google", "cpc"],
  );
  assert.equal(resolveTouch("https://ambesh.com/?fbclid=x", "", HOST, NOW)?.source, "facebook");
  assert.equal(resolveTouch("https://ambesh.com/?li_fat_id=x", "", HOST, NOW)?.medium, "paid-social");
});

test("referrers are classified as search, social, AI or referral", () => {
  const r = (ref: string) => {
    const t = resolveTouch("https://ambesh.com/about", ref, HOST, NOW);
    return t && `${t.source}/${t.medium}`;
  };
  assert.equal(r("https://www.google.co.in/"), "google/organic");
  assert.equal(r("https://www.bing.com/search?q=x"), "bing/organic");
  assert.equal(r("https://t.co/xyz"), "x/social");
  assert.equal(r("https://m.facebook.com/"), "facebook/social");
  assert.equal(r("https://chatgpt.com/"), "chatgpt/ai");
  assert.equal(r("https://gemini.google.com/app"), "gemini/ai");
  assert.equal(r("https://www.perplexity.ai/"), "perplexity/ai");
  assert.equal(r("https://bdatechnologies.com/about"), "bdatechnologies.com/referral");
});

test("direct visits and internal navigation return null", () => {
  assert.equal(resolveTouch("https://ambesh.com/about", "", HOST, NOW), null);
  assert.equal(resolveTouch("https://ambesh.com/about", "https://ambesh.com/", HOST, NOW), null);
  assert.equal(resolveTouch("https://www.ambesh.com/about", "https://ambesh.com/", "www.ambesh.com", NOW), null);
});

test("first touch is kept, last touch moves on, direct never overwrites", () => {
  const direct: Touch = { source: "(direct)", medium: "(none)", landingPage: "/", at: "d" };
  const li: Touch = { source: "linkedin", medium: "social", landingPage: "/", at: "1" };
  const g: Touch = { source: "google", medium: "organic", landingPage: "/", at: "2" };

  let a = mergeAttribution({}, li, direct);
  assert.deepEqual(a, { first: li, last: li });
  a = mergeAttribution(a, null, direct);
  assert.deepEqual(a, { first: li, last: li });
  a = mergeAttribution(a, g, direct);
  assert.deepEqual(a, { first: li, last: g });
  assert.deepEqual(mergeAttribution({}, null, direct), { first: direct, last: direct });
});

test("CRM note lists first and last touch", () => {
  const lines = describeAttribution({
    first: { source: "linkedin", medium: "social", campaign: "dec-post", landingPage: "/training", at: "1" },
    last: { source: "google", medium: "organic", landingPage: "/contact", at: "2" },
  });
  assert.ok(lines.includes("First touch: linkedin / social"));
  assert.ok(lines.includes("  Campaign: dec-post"));
  assert.ok(lines.includes("Last touch: google / organic"));
  assert.deepEqual(describeAttribution(undefined), []);
});

test("sanitize drops junk and caps lengths", () => {
  assert.equal(sanitizeAttribution(null), undefined);
  assert.equal(sanitizeAttribution({ first: { source: 1 } }), undefined);
  const s = sanitizeAttribution({ first: { source: "x".repeat(500), medium: "social", evil: "y" } });
  assert.equal(s?.first?.source.length, 150);
  assert.equal((s?.first as Record<string, unknown>).evil, undefined);
});

test("venture links get ambesh.com UTMs, other links are untouched", () => {
  assert.equal(
    tagVentureLink("https://linkassist.ai/", "/"),
    "https://linkassist.ai/?utm_source=ambesh.com&utm_medium=referral&utm_campaign=ambesh-website&utm_content=home",
  );
  assert.equal(
    tagVentureLink("https://career.bdatechnologies.com/jobs?x=1", "/ventures"),
    "https://career.bdatechnologies.com/jobs?x=1&utm_source=ambesh.com&utm_medium=referral&utm_campaign=ambesh-website&utm_content=ventures",
  );
  assert.equal(tagVentureLink("https://linkassist.ai/?utm_source=other", "/"), "https://linkassist.ai/?utm_source=other");
  assert.equal(tagVentureLink("https://www.linkedin.com/in/ambeshtiwari", "/"), "https://www.linkedin.com/in/ambeshtiwari");
  assert.equal(tagVentureLink("https://ambesh.com/about", "/"), "https://ambesh.com/about");
  assert.equal(tagVentureLink("mailto:hi@bdatechnologies.com", "/"), "mailto:hi@bdatechnologies.com");
  assert.equal(pageSlug("/training/ai-training-in-x/"), "training-ai-training-in-x");
});
