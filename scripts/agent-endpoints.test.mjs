// End-to-end checks for the agent-facing endpoints.
// Run against a running server:  BASE_URL=http://localhost:3000 npm run test:agents
import { describe, it } from "node:test";
import assert from "node:assert/strict";

const BASE = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const BROWSER_ACCEPT = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";

const get = (path, accept, method = "GET") =>
  fetch(BASE + path, { method, headers: accept ? { Accept: accept } : {}, redirect: "manual" });

// Links in llms.txt and the sitemap are absolute on the canonical host;
// map them onto whichever server is under test.
const CANONICAL = "https://ambesh.com";
const toPath = (url) => (url.startsWith(CANONICAL) ? url.slice(CANONICAL.length) || "/" : url);

const jsonLdBlocks = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) =>
    JSON.parse(m[1]),
  );

const varyHas = (res, token) =>
  (res.headers.get("vary") || "")
    .split(",")
    .map((v) => v.trim().toLowerCase())
    .includes(token.toLowerCase());

describe("markdown content negotiation", () => {
  for (const path of ["/", "/about", "/ventures", "/insights"]) {
    it(`serves ${path} as markdown when asked`, async () => {
      const res = await get(path, "text/markdown");
      assert.equal(res.status, 200);
      assert.match(res.headers.get("content-type") || "", /^text\/markdown/);
      assert.ok(varyHas(res, "Accept"), "Vary must include Accept");
      const body = await res.text();
      assert.match(body, /^---\n/);
      assert.match(body, /^# .+/m, "markdown should contain an H1");
      assert.doesNotMatch(body, /<script|<div/i);
    });
  }

  it("keeps HTML for browsers and marks it as varying on Accept", async () => {
    const res = await get("/", BROWSER_ACCEPT);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") || "", /^text\/html/);
    assert.ok(varyHas(res, "Accept"));
    assert.match(res.headers.get("link") || "", /rel="alternate"; type="text\/markdown"/);
  });

  it("keeps HTML when HTML is preferred over markdown", async () => {
    const res = await get("/", "text/html, text/markdown;q=0.5");
    assert.match(res.headers.get("content-type") || "", /^text\/html/);
  });

  it("answers HEAD requests for markdown without a body", async () => {
    const res = await get("/", "text/markdown", "HEAD");
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") || "", /^text\/markdown/);
    assert.equal((await res.text()).length, 0);
  });
});

describe("old WordPress addresses", () => {
  it("permanently redirect to the matching new page", async () => {
    for (const [from, to] of [
      ["/about-ambesh-tiwari/", "/about"],
      ["/blog/page/2/", "/insights"],
      ["/book-call/", "/contact"],
      ["/privacy-policy/", "/privacy"],
    ]) {
      const res = await get(from, BROWSER_ACCEPT);
      assert.equal(res.status, 301, from);
      assert.equal(res.headers.get("location"), to, from);
    }
  });
});

describe("404 handling", () => {
  const missing = "/this-page-does-not-exist-agent-check";

  it("returns a real 404 with a markdown body for agents", async () => {
    for (const accept of ["*/*", "text/markdown", undefined]) {
      const res = await get(missing, accept);
      assert.equal(res.status, 404, `Accept: ${accept}`);
      assert.match(res.headers.get("content-type") || "", /^text\/markdown/);
      const body = await res.text();
      assert.match(body, /llms\.txt/);
      assert.match(body, /sitemap\.xml/);
    }
  });

  it("also returns a markdown 404 for underscore paths (audit probes like /__probe)", async () => {
    const res = await get("/__ora-404-probe-0a1g9oy4", "text/markdown");
    assert.equal(res.status, 404);
    assert.match(res.headers.get("content-type") || "", /^text\/markdown/);
    const body = await res.text();
    assert.ok(body.length >= 20);
    assert.match(body, /llms\.txt/);
  });

  it("leaves the framework's server-function prefix to the framework", async () => {
    const res = await get("/_serverFn/does-not-exist", "text/markdown");
    assert.doesNotMatch(res.headers.get("content-type") || "", /^text\/markdown/);
  });

  it("returns the normal HTML 404 page to browsers", async () => {
    const res = await get(missing, BROWSER_ACCEPT);
    assert.equal(res.status, 404);
    assert.match(res.headers.get("content-type") || "", /^text\/html/);
  });
});

describe("machine-readable files", () => {
  it("serves llms.txt in the llms.txt format", async () => {
    const res = await get("/llms.txt");
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") || "", /^text\/(plain|markdown)/);
    const body = await res.text();
    assert.match(body, /^# .+\n\n> .+/, "starts with an H1 and a blockquote summary");
    assert.match(body, /^## /m, "has at least one H2 section of links");
    const links = [...body.matchAll(/\]\(((?:https:\/\/ambesh\.com)?\/[^)\s]*)\)/g)].map((m) =>
      toPath(m[1]),
    );
    assert.ok(links.length > 5);
    for (const link of links) {
      const page = await get(link, "text/markdown");
      assert.equal(page.status, 200, `llms.txt link ${link} should resolve`);
    }
  });

  it("tells agents when to use the site, inside the llms.txt free-text area", async () => {
    const body = await (await get("/llms.txt")).text();
    const beforeFirstH2 = body.split(/^## /m)[0];
    assert.match(beforeFirstH2, /When to use this site/);
    assert.match(beforeFirstH2, /Not the right source for/);
    assert.match(beforeFirstH2, /How to use it/);
    assert.match(beforeFirstH2, /Accept: text\/markdown/);
    assert.doesNotMatch(beforeFirstH2.split("\n").slice(1).join("\n"), /^#/m, "no headings before the first H2");
  });

  it("publishes a complete Organization with contact details and address", async () => {
    const html = await (await get("/", BROWSER_ACCEPT)).text();
    const blocks = jsonLdBlocks(html).flatMap((b) => b["@graph"] ?? [b]);
    const org = blocks.find((b) => b["@type"] === "Organization");
    assert.ok(org, "Organization JSON-LD present");
    assert.ok(org.email || org.telephone || org.contactPoint?.email || org.contactPoint?.telephone);
    assert.equal(org.contactPoint?.["@type"], "ContactPoint");
    assert.equal(org.address?.["@type"], "PostalAddress");
  });

  it("serves at least 5% of the homepage HTML as readable text, with one H1", async () => {
    const html = await (await get("/", BROWSER_ACCEPT)).text();
    const body = html.replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<svg\b[\s\S]*?<\/svg>/g, "");
    const text = body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    assert.ok(text.length >= 500, "at least 500 characters of text");
    assert.ok(text.length / html.length >= 0.05, `content ratio ${(100 * text.length / html.length).toFixed(1)}%`);
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
  });

  it("serves robots.txt that points to the sitemap", async () => {
    const res = await get("/robots.txt");
    assert.equal(res.status, 200);
    const body = await res.text();
    assert.match(body, /Sitemap:\s*https:\/\/ambesh\.com\/sitemap\.xml/i);
    assert.match(body, /Disallow:\s*\/admin\//);
  });

  it("serves a valid XML sitemap", async () => {
    const res = await get("/sitemap.xml");
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") || "", /xml/);
    const body = await res.text();
    assert.match(body, /<urlset[\s\S]*<loc>[\s\S]*<\/urlset>/);
  });

  it("lists only live pages, each with a self-referencing canonical", async () => {
    const body = await (await get("/sitemap.xml")).text();
    const locs = [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    for (const required of ["/profile", "/why-ambesh"]) {
      assert.ok(locs.includes(CANONICAL + required), `sitemap should list ${required}`);
    }
    for (const loc of locs) {
      const res = await get(toPath(loc), BROWSER_ACCEPT);
      assert.equal(res.status, 200, `${loc} should return 200`);
      const html = await res.text();
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      assert.equal(canonical, loc, `${loc} canonical`);
    }
  });
});

describe("identity and hiring pages", () => {
  it("serves the profile as server-rendered HTML with ProfilePage data", async () => {
    const html = await (await get("/profile", BROWSER_ACCEPT)).text();
    assert.match(html, /<h1[^>]*>Ambesh Kumar Tiwari<\/h1>/);
    assert.match(html, /founder of BDA Technologies/);
    const page = jsonLdBlocks(html).find((b) => b["@type"] === "ProfilePage");
    assert.ok(page, "ProfilePage JSON-LD present");
    assert.equal(page.mainEntity["@id"], `${CANONICAL}/#person`);
  });

  it("serves why-ambesh with visible FAQs matching its FAQPage data", async () => {
    const html = await (await get("/why-ambesh", BROWSER_ACCEPT)).text();
    assert.match(html, /<h1[^>]*>Why Work With Ambesh Kumar Tiwari\?<\/h1>/);
    const faq = jsonLdBlocks(html).find((b) => b["@type"] === "FAQPage");
    assert.ok(faq && faq.mainEntity.length >= 5, "FAQPage JSON-LD present");
    for (const q of faq.mainEntity) {
      const visible = q.acceptedAnswer.text.replace(/'/g, "&#x27;");
      assert.ok(html.includes(visible), `answer visible in HTML: ${q.name}`);
    }
  });

  it("puts every contact and training FAQ answer in the HTML, not only after a click", async () => {
    for (const path of ["/contact", "/training"]) {
      const html = await (await get(path, BROWSER_ACCEPT)).text();
      const faq = jsonLdBlocks(html).find((b) => b["@type"] === "FAQPage");
      assert.ok(faq, `${path} FAQPage`);
      for (const q of faq.mainEntity) {
        const visible = q.acceptedAnswer.text.replace(/'/g, "&#x27;");
        assert.ok(html.includes(visible), `${path} answer in HTML: ${q.name}`);
      }
    }
  });

  it("publishes one stable Person entity site-wide", async () => {
    for (const path of ["/", "/about", "/book"]) {
      const html = await (await get(path, BROWSER_ACCEPT)).text();
      const graph = jsonLdBlocks(html).find((b) => Array.isArray(b["@graph"]));
      const person = graph?.["@graph"].find((n) => n["@type"] === "Person");
      assert.equal(person?.["@id"], `${CANONICAL}/#person`, `${path} Person @id`);
      assert.ok(person?.sameAs?.includes("https://x.com/iambeshtiwari"), `${path} sameAs`);
    }
  });

});

describe("engagement library", () => {
  const SLUGS = [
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

  it("lists all nine engagements on /training in the server-rendered HTML", async () => {
    const res = await get("/training", BROWSER_ACCEPT);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('id="engagements"'));
    for (const slug of SLUGS) assert.ok(html.includes(`href="/training/${slug}"`), slug);
  });

  it("permanently redirects the retired /work addresses", async () => {
    const lib = await get("/work", BROWSER_ACCEPT);
    assert.equal(lib.status, 301);
    assert.match(lib.headers.get("location") || "", /\/training#engagements$/);
    const old = await get("/work/landmark-group-ai-training", BROWSER_ACCEPT);
    assert.equal(old.status, 301);
    assert.match(old.headers.get("location") || "", /\/training\/ai-training-in-landmark-group$/);
    assert.equal((await get("/work/not-a-real-engagement", BROWSER_ACCEPT)).status, 404);
    const prev = await get("/training/training-in-icsi", BROWSER_ACCEPT);
    assert.equal(prev.status, 301);
    assert.match(prev.headers.get("location") || "", /\/training\/ai-training-in-icsi$/);
  });

  it("gives every engagement its own H1, title, canonical, Article and breadcrumb", async () => {
    const sitemap = await (await get("/sitemap.xml")).text();
    const llms = await (await get("/llms.txt")).text();
    const titles = new Set();
    for (const slug of SLUGS) {
      const res = await get(`/training/${slug}`, BROWSER_ACCEPT);
      assert.equal(res.status, 200, slug);
      const html = await res.text();
      assert.match(html, /<h1[^>]*>[\s\S]+?<\/h1>/, `${slug} H1`);
      const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
      assert.ok(title && !titles.has(title), `${slug} unique title`);
      titles.add(title);
      assert.ok(html.includes(`<link rel="canonical" href="${CANONICAL}/training/${slug}"/>`), `${slug} canonical`);
      const blocks = jsonLdBlocks(html);
      const article = blocks.find((b) => b["@type"] === "Article");
      assert.equal(article?.author?.["@id"], `${CANONICAL}/#person`, `${slug} Article author`);
      assert.ok(blocks.some((b) => b["@type"] === "BreadcrumbList"), `${slug} breadcrumb`);
      assert.ok(!blocks.some((b) => ["Review", "Event", "EmployeeRole"].includes(b["@type"])), slug);
      // Drafts stay out of indexes; approved pages are listed.
      const draft = /<meta name="robots" content="noindex/.test(html);
      const listed = sitemap.includes(`${CANONICAL}/training/${slug}<`);
      assert.equal(listed, !draft, `${slug} sitemap matches approval`);
      assert.equal(llms.includes(`/training/${slug})`), !draft, `${slug} llms.txt matches approval`);
    }
  });

  it("meets the training page SEO spec", async () => {
    const html = await (await get("/training", BROWSER_ACCEPT)).text();
    assert.match(html, /<title>Corporate AI Training &amp; Workshops in India \| Ambesh Kumar Tiwari<\/title>/);
    const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => m[1].replace(/<[^>]+>/g, "").trim());
    assert.deepEqual(h1s, ["Corporate AI Training &amp; Workshops"]);
    const blocks = jsonLdBlocks(html);
    const service = blocks.find((b) => b["@type"] === "Service");
    assert.equal(service?.provider?.["@id"], `${CANONICAL}/#person`);
    const list = blocks.find((b) => b["@type"] === "ItemList");
    assert.equal(list?.itemListElement?.filter((i) => i.item["@type"] === "Course").length, 6);
    assert.ok(blocks.some((b) => b["@type"] === "BreadcrumbList"));
    assert.ok(blocks.some((b) => Array.isArray(b["@graph"]) && b["@graph"].some((n) => n["@type"] === "Person")));
    for (const href of ['href="/profile"', 'href="/why-ambesh"', 'href="/training/ai-training-in-icsi"', 'href="/contact?service=training"']) {
      assert.ok(html.includes(href), `training links ${href}`);
    }
  });

  it("offers the trainer profile download and shows approved testimonials", async () => {
    const html = await (await get("/training", BROWSER_ACCEPT)).text();
    assert.ok(html.includes('href="/ambesh-ai-trainer-profile.pdf"'), "download link");
    const pdf = await get("/ambesh-ai-trainer-profile.pdf");
    assert.equal(pdf.status, 200);
    assert.match(pdf.headers.get("content-type") || "", /application\/pdf/);
    assert.ok(html.includes("Voices from the Training Room"), "testimonials section");
    assert.ok(!html.includes("Insert an authentic"), "no placeholder copy");
  });

  it("returns 404 for an unknown engagement", async () => {
    const res = await get("/training/not-a-real-engagement", BROWSER_ACCEPT);
    assert.equal(res.status, 404);
  });

  it("links engagements from profile and why-ambesh", async () => {
    for (const path of ["/profile", "/why-ambesh"]) {
      const html = await (await get(path, BROWSER_ACCEPT)).text();
      assert.ok(html.includes('href="/training#engagements"'), `${path} links to the engagements`);
      assert.ok(html.includes('href="/training/ai-training-in-landmark-group"'), `${path} links an engagement page`);
    }
  });

  it("serves the new pages as markdown for agents", async () => {
    for (const path of ["/profile", "/why-ambesh"]) {
      const res = await get(path, "text/markdown");
      assert.equal(res.status, 200);
      assert.match(res.headers.get("content-type") || "", /^text\/markdown/);
    }
  });
});

describe("renamed images", () => {
  it("old image URLs 301 to the new file, which loads", async () => {
    for (const [oldPath, newPath] of [
      ["/service-os.webp", "/ai-business-operating-system-dashboards.webp"],
      ["/ambesh-hero-cutout-640.webp", "/ambesh-kumar-tiwari-ai-educator-640.webp"],
      ["/podcast/inspire-cover.jpg", "/podcast/inspire-with-ambesh-tiwari-podcast-cover.jpg"],
    ]) {
      const res = await fetch(BASE + oldPath, { redirect: "manual" });
      assert.equal(res.status, 301, oldPath);
      assert.equal(res.headers.get("location"), newPath);
      const img = await fetch(BASE + newPath);
      assert.equal(img.status, 200, newPath);
      assert.match(img.headers.get("content-type") ?? "", /^image\//);
    }
  });
});
