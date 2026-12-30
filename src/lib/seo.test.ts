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

test("site graph links Person, BDA and WebSite by stable @ids without unverified claims", async () => {
  const { siteGraph, PERSON_ID, BDA_ID, WEBSITE_ID } = await import("./seo.ts");
  assert.equal(PERSON_ID, "https://ambesh.com/#person");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const byType: Record<string, any> = Object.fromEntries(
    siteGraph["@graph"].map((n) => [n["@type"], n]),
  );
  assert.equal(byType.Person["@id"], PERSON_ID);
  assert.equal(byType.Person.worksFor["@id"], BDA_ID);
  assert.equal(byType.Organization["@id"], BDA_ID);
  assert.equal(byType.Organization.founder["@id"], PERSON_ID);
  assert.equal(byType.WebSite["@id"], WEBSITE_ID);
  assert.equal(byType.WebSite.publisher["@id"], PERSON_ID);
  // Site name Google shows above results.
  assert.equal(byType.WebSite.name, "Ambesh Kumar Tiwari");
  assert.equal(byType.WebSite.url, "https://ambesh.com/");
  assert.doesNotMatch(JSON.stringify(siteGraph), /alumniOf|aggregateRating/);
  // Organization carries contact details and an address (agent-readiness).
  const org = byType.Organization;
  assert.equal(org.email, "hello@ambesh.com");
  assert.equal(org.contactPoint["@type"], "ContactPoint");
  assert.ok(org.contactPoint.contactType && (org.contactPoint.email || org.contactPoint.telephone));
  assert.equal(org.address["@type"], "PostalAddress");
  assert.equal(org.address.addressCountry, "IN");
  assert.deepEqual(byType.Person.sameAs, [
    "https://www.linkedin.com/in/ambeshtiwari",
    "https://www.youtube.com/@ambeshtiwari",
    "https://www.instagram.com/iambeshtiwari",
    "https://x.com/iambeshtiwari",
    "https://www.facebook.com/ambeshtiwariofficial",
    "https://topmate.io/ambeshtiwari",
  ]);
});
