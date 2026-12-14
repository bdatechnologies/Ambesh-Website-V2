import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  addVary,
  explicitlyAcceptsHtml,
  htmlToMarkdown,
  notFoundMarkdown,
  pageToMarkdown,
  prefersMarkdown,
} from "./agent-markdown.ts";

describe("prefersMarkdown", () => {
  it("selects markdown when it is the only type asked for", () => {
    assert.equal(prefersMarkdown("text/markdown"), true);
  });

  it("selects markdown when it has a higher q-value than HTML", () => {
    assert.equal(prefersMarkdown("text/markdown, text/html;q=0.5"), true);
    assert.equal(prefersMarkdown("text/html;q=0.4, text/markdown;q=0.9"), true);
  });

  it("keeps HTML when HTML has the higher q-value", () => {
    assert.equal(prefersMarkdown("text/html, text/markdown;q=0.5"), false);
  });

  it("breaks ties by order in the header", () => {
    assert.equal(prefersMarkdown("text/markdown, text/html"), true);
    assert.equal(prefersMarkdown("text/html, text/markdown"), false);
  });

  it("never selects markdown from wildcards or browser headers", () => {
    assert.equal(prefersMarkdown("*/*"), false);
    assert.equal(prefersMarkdown("text/*"), false);
    assert.equal(prefersMarkdown(null), false);
    assert.equal(
      prefersMarkdown("text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"),
      false,
    );
  });

  it("ignores markdown explicitly refused with q=0", () => {
    assert.equal(prefersMarkdown("text/markdown;q=0"), false);
  });

  it("prefers markdown over a lower-weighted wildcard", () => {
    assert.equal(prefersMarkdown("text/markdown, */*;q=0.1"), true);
  });
});

describe("explicitlyAcceptsHtml", () => {
  it("is true for browser Accept headers", () => {
    assert.equal(explicitlyAcceptsHtml("text/html,application/xhtml+xml,*/*;q=0.8"), true);
  });

  it("is false for wildcard-only and markdown-only clients", () => {
    assert.equal(explicitlyAcceptsHtml("*/*"), false);
    assert.equal(explicitlyAcceptsHtml(null), false);
    assert.equal(explicitlyAcceptsHtml("text/markdown"), false);
  });
});

describe("addVary", () => {
  it("adds Accept to an empty or existing Vary header without duplicates", () => {
    assert.equal(addVary(null, "Accept"), "Accept");
    assert.equal(addVary("Accept-Encoding", "Accept"), "Accept-Encoding, Accept");
    assert.equal(addVary("accept, Accept-Encoding", "Accept"), "accept, Accept-Encoding");
    assert.equal(addVary("*", "Accept"), "*");
  });
});

describe("htmlToMarkdown", () => {
  it("converts headings, paragraphs, emphasis, links and lists", () => {
    const md = htmlToMarkdown(
      `<h1>Hello <br/>world</h1><p>Some <strong>bold</strong> and <em>italic</em> text with a <a href="/about">link</a>.</p><ul><li>One</li><li>Two</li></ul>`,
      { origin: "https://example.com" },
    );
    assert.match(md, /^# Hello world$/m);
    assert.match(md, /Some \*\*bold\*\* and \*italic\* text with a \[link\]\(https:\/\/example\.com\/about\)/);
    assert.match(md, /^- One\n- Two$/m);
  });

  it("drops scripts, styles, svg, forms, buttons and aria-hidden content", () => {
    const md = htmlToMarkdown(
      `<p>Keep</p><script>alert(1)</script><style>.a{}</style><svg><path/></svg><form><input/></form><button>Click</button><div aria-hidden="true">Duplicate</div>`,
    );
    assert.equal(md.trim(), "Keep");
  });

  it("decodes HTML entities", () => {
    assert.equal(htmlToMarkdown("<p>Tom &amp; Jerry&#39;s &ldquo;show&rdquo;</p>").trim(), "Tom & Jerry's “show”");
  });

  it("keeps image alt text and skips decorative images", () => {
    const md = htmlToMarkdown(`<img src="/a.png" alt="Logo"/><img src="/b.png" alt=""/>`, {
      origin: "https://example.com",
    });
    assert.equal(md.trim(), "![Logo](https://example.com/a.png)");
  });

  it("separates links that sit next to each other", () => {
    const md = htmlToMarkdown(`<p><a href="/a">A</a><a href="/b">B</a></p>`);
    assert.match(md, /\[A\]\(\/a\) \[B\]\(\/b\)/);
  });
});

describe("pageToMarkdown", () => {
  it("adds front matter and uses only the main element", () => {
    const html = `<html><head><title>Page &amp; Title</title><meta name="description" content="About this page"/></head><body><header><a href="/">Nav</a></header><main><h1>Main heading</h1><p>Body text.</p></main><footer>Footer</footer></body></html>`;
    const md = pageToMarkdown(html, "https://example.com/about");
    assert.match(md, /^---\ntitle: "Page & Title"\ndescription: "About this page"\nurl: https:\/\/example\.com\/about\n---/);
    assert.match(md, /# Main heading/);
    assert.doesNotMatch(md, /Footer|Nav/);
  });
});

describe("notFoundMarkdown", () => {
  it("names the missing path and links to llms.txt and the sitemap", () => {
    const md = notFoundMarkdown("/missing", "https://example.com");
    assert.match(md, /^# 404: Page not found/);
    assert.match(md, /`\/missing`/);
    assert.match(md, /\(https:\/\/example\.com\/llms\.txt\)/);
    assert.match(md, /\(https:\/\/example\.com\/sitemap\.xml\)/);
  });
});
