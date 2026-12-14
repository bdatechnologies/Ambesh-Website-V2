// End-to-end checks for the agent-facing endpoints.
// Run against a running server:  BASE_URL=http://localhost:3000 npm run test:agents
import { describe, it } from "node:test";
import assert from "node:assert/strict";

const BASE = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const BROWSER_ACCEPT = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";

const get = (path, accept, method = "GET") =>
  fetch(BASE + path, { method, headers: accept ? { Accept: accept } : {}, redirect: "manual" });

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
    const links = [...body.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1]);
    assert.ok(links.length > 5);
    for (const link of links) {
      const page = await get(link, "text/markdown");
      assert.equal(page.status, 200, `llms.txt link ${link} should resolve`);
    }
  });

  it("serves robots.txt that points to the sitemap", async () => {
    const res = await get("/robots.txt");
    assert.equal(res.status, 200);
    assert.match(await res.text(), /Sitemap:\s*https?:\/\/\S+\/sitemap\.xml/i);
  });

  it("serves a valid XML sitemap", async () => {
    const res = await get("/sitemap.xml");
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") || "", /xml/);
    const body = await res.text();
    assert.match(body, /<urlset[\s\S]*<loc>[\s\S]*<\/urlset>/);
  });
});
