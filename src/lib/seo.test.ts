import { test } from "node:test";
import assert from "node:assert/strict";
import { buildMeta } from "./seo.ts";

const content = (meta: Array<Partial<Record<string, string>>>, key: string) =>
  meta.find((m) => m.property === key || m.name === key)?.content;

test("buildMeta uses title/description for social tags by default", () => {
  const { meta } = buildMeta({ path: "/x", title: "T", description: "D" });
  assert.equal(content(meta, "og:title"), "T");
  assert.equal(content(meta, "og:description"), "D");
  assert.equal(content(meta, "twitter:title"), "T");
  assert.equal(content(meta, "twitter:description"), "D");
});

test("buildMeta applies ogTitle/ogDescription overrides to OG and Twitter only", () => {
  const { meta } = buildMeta({
    path: "/",
    title: "T",
    description: "D",
    ogTitle: "OT",
    ogDescription: "OD",
  });
  assert.equal(meta[0].title, "T");
  assert.equal(content(meta, "description"), "D");
  assert.equal(content(meta, "og:title"), "OT");
  assert.equal(content(meta, "og:description"), "OD");
  assert.equal(content(meta, "twitter:title"), "OT");
  assert.equal(content(meta, "twitter:description"), "OD");
});

test("canonical URL and default share image are on ambesh.com", async () => {
  const { SITE_URL, DEFAULT_OG_IMAGE } = await import("./seo.ts");
  assert.equal(SITE_URL, "https://ambesh.com");
  assert.equal(DEFAULT_OG_IMAGE, "https://ambesh.com/og-image.jpg");
  const { meta, links } = buildMeta({ path: "/about", title: "T", description: "D" });
  assert.equal(links[0].href, "https://ambesh.com/about");
  assert.equal(content(meta, "og:url"), "https://ambesh.com/about");
  assert.equal(content(meta, "og:image"), "https://ambesh.com/og-image.jpg");
});
