import { test } from "node:test";
import assert from "node:assert/strict";
import { legacyImageRedirect, legacyRedirect } from "./legacy-redirects.ts";

test("old About URL redirects to /about, with or without trailing slash", () => {
  assert.equal(legacyRedirect("/about-ambesh-tiwari/"), "/about");
  assert.equal(legacyRedirect("/about-ambesh-tiwari"), "/about");
  assert.equal(legacyRedirect("/About-Ambesh-Tiwari/"), "/about");
});

test("old blog posts, categories and archives go to Insights", () => {
  assert.equal(legacyRedirect("/blog/"), "/insights");
  assert.equal(legacyRedirect("/blog/page/3/"), "/insights");
  assert.equal(legacyRedirect("/why-personal-branding-is-important/"), "/insights");
});

test("calls, podcast, training and policy pages map to their new homes", () => {
  assert.equal(legacyRedirect("/book-call/"), "/contact");
  assert.equal(legacyRedirect("/be-my-podcast-guest/"), "/podcast");
  assert.equal(legacyRedirect("/chatgpt/"), "/training");
  assert.equal(legacyRedirect("/privacy-policy/"), "/privacy");
});

test("current pages and unknown paths are left alone", () => {
  for (const p of ["/", "/about", "/training", "/insights", "/contact", "/no-such-page"]) {
    assert.equal(legacyRedirect(p), null, p);
  }
});

test("renamed images point to their new descriptive file names", () => {
  assert.equal(legacyImageRedirect("/service-os.webp"), "/ai-business-operating-system-dashboards.webp");
  assert.equal(legacyImageRedirect("/ambesh-tiwari.jpg"), "/ambesh-kumar-tiwari-portrait.jpg");
  assert.equal(legacyImageRedirect("/training/landmark-group-dubai.webp"), "/training/ai-training-landmark-group-dubai.webp");
  assert.equal(legacyImageRedirect("/og-image.jpg"), null);
  assert.equal(legacyImageRedirect("/ambesh-kumar-tiwari-portrait.jpg"), null);
});
