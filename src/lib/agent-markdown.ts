/**
 * Helpers that make the site readable for AI agents:
 * - Accept header negotiation for `text/markdown` (acceptmarkdown.com)
 * - A small, dependency-free HTML to Markdown converter for rendered pages
 * - A markdown body for 404 responses that points agents somewhere useful
 *
 * Kept free of path aliases and runtime dependencies so Node's built-in test
 * runner can import it directly.
 */

export const MARKDOWN_CONTENT_TYPE = "text/markdown; charset=utf-8";

type MediaRange = { type: string; q: number; index: number };

function parseAccept(header: string | null | undefined): MediaRange[] {
  if (!header) return [];
  return header
    .split(",")
    .map((part, index) => {
      const [rawType, ...params] = part.trim().split(";");
      let q = 1;
      for (const param of params) {
        const [key, value] = param.trim().split("=");
        if (key?.trim().toLowerCase() === "q") {
          const parsed = Number.parseFloat(value ?? "");
          q = Number.isFinite(parsed) ? Math.min(Math.max(parsed, 0), 1) : 1;
        }
      }
      return { type: (rawType ?? "").trim().toLowerCase(), q, index };
    })
    .filter((range) => range.type.length > 0);
}

/** Quality the client gives a concrete media type, following RFC 9110 specificity rules. */
function qualityFor(ranges: MediaRange[], mediaType: string): { q: number; index: number } {
  const [major] = mediaType.split("/");
  const exact = ranges.find((r) => r.type === mediaType);
  if (exact) return { q: exact.q, index: exact.index };
  const partial = ranges.find((r) => r.type === `${major}/*`);
  if (partial) return { q: partial.q, index: partial.index };
  const any = ranges.find((r) => r.type === "*/*");
  if (any) return { q: any.q, index: any.index };
  return { q: 0, index: Number.POSITIVE_INFINITY };
}

/**
 * True when the client explicitly asks for markdown and prefers it over HTML.
 * Wildcards alone (e.g. `*\/*`) never select markdown, so browsers and generic
 * crawlers keep getting HTML.
 */
export function prefersMarkdown(accept: string | null | undefined): boolean {
  const ranges = parseAccept(accept);
  const md = ranges.find((r) => r.type === "text/markdown");
  if (!md || md.q <= 0) return false;
  const html = qualityFor(ranges, "text/html");
  if (md.q !== html.q) return md.q > html.q;
  return md.index <= html.index;
}

/** True when the client names text/html (or text/*) explicitly, as browsers do. */
export function explicitlyAcceptsHtml(accept: string | null | undefined): boolean {
  return parseAccept(accept).some(
    (r) => (r.type === "text/html" || r.type === "text/*") && r.q > 0,
  );
}

/** Adds a token to a Vary header value without duplicating it. */
export function addVary(existing: string | null, token: string): string {
  const parts = (existing ?? "")
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.includes("*")) return "*";
  if (!parts.some((p) => p.toLowerCase() === token.toLowerCase())) parts.push(token);
  return parts.join(", ");
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  hellip: "…",
  rsquo: "’",
  lsquo: "‘",
  rdquo: "”",
  ldquo: "“",
  middot: "·",
  copy: "©",
  rarr: "→",
};

export function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code: string) => {
    if (code[0] === "#") {
      const n = code[1]?.toLowerCase() === "x" ? Number.parseInt(code.slice(2), 16) : Number.parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : match;
    }
    return ENTITIES[code.toLowerCase()] ?? match;
  });
}

const DROP_WITH_CONTENT = [
  "script",
  "style",
  "noscript",
  "template",
  "svg",
  "iframe",
  "canvas",
  "form",
  "button",
  "select",
  "textarea",
  "head",
  "elevenlabs-convai",
];

function absolutise(href: string, origin?: string): string {
  if (!origin || !href.startsWith("/") || href.startsWith("//")) return href;
  return origin.replace(/\/$/, "") + href;
}

/** Picks the page's main content when it exists, otherwise the body. */
export function extractMainHtml(html: string): string {
  const main = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/i);
  if (main) return main[1];
  const body = html.match(/<body\b[^>]*>([\s\S]*)<\/body>/i);
  return body ? body[1] : html;
}

export function extractTitle(html: string): string | undefined {
  const m = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  return m ? decodeEntities(m[1].replace(/\s+/g, " ").trim()) : undefined;
}

export function extractDescription(html: string): string | undefined {
  const m =
    html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i) ??
    html.match(/<meta\s+content=["']([^"']*)["']\s+name=["']description["']/i);
  return m ? decodeEntities(m[1].trim()) : undefined;
}

/**
 * Converts rendered page HTML into readable Markdown. It handles the elements
 * this site uses for content (headings, paragraphs, lists, links, emphasis,
 * quotes, images) and drops interactive or decorative markup.
 */
export function htmlToMarkdown(html: string, options: { origin?: string } = {}): string {
  let s = html;

  s = s.replace(/<!--[\s\S]*?-->/g, "");
  for (const tag of DROP_WITH_CONTENT) {
    s = s.replace(new RegExp(`<${tag}\\b[\\s\\S]*?<\\/${tag}>`, "gi"), "");
    s = s.replace(new RegExp(`<${tag}\\b[^>]*\\/?>`, "gi"), "");
  }
  // Content hidden from assistive tech is decorative (marquee duplicates, icons).
  s = s.replace(/<(\w+)\b[^>]*aria-hidden=["']true["'][^>]*>[\s\S]*?<\/\1>/gi, "");

  s = s.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_m, level: string, inner: string) => {
    const text = inner.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    return text ? `\n\n${"#".repeat(Number(level))} ${text}\n\n` : "";
  });

  s = s.replace(/<img\b[^>]*>/gi, (tag) => {
    const alt = tag.match(/\balt=["']([^"']*)["']/i)?.[1]?.trim();
    const src = tag.match(/\bsrc=["']([^"']*)["']/i)?.[1];
    return alt && src ? `![${alt}](${absolutise(src, options.origin)})` : "";
  });

  s = s.replace(/<a\b[^>]*>([\s\S]*?)<\/a>/gi, (tag, inner: string) => {
    const href = tag.match(/\bhref=["']([^"']*)["']/i)?.[1];
    const text = inner.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (!text) return "";
    if (!href || href.startsWith("#") || href.startsWith("javascript:")) return text;
    return ` [${text}](${absolutise(href, options.origin)}) `;
  });

  s = s.replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_m, _t, inner: string) => {
    const text = inner.trim();
    return text ? `**${text}**` : "";
  });
  s = s.replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_m, _t, inner: string) => {
    const text = inner.trim();
    return text ? `*${text}*` : "";
  });

  s = s.replace(/<li\b[^>]*>/gi, "\n- ").replace(/<\/li>/gi, "");
  s = s.replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (_m, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    return text ? `\n\n> ${text}\n\n` : "";
  });
  s = s.replace(/<br\s*\/?>/gi, "\n");
  s = s.replace(/<\/?(p|div|section|article|header|footer|aside|nav|ul|ol|figure|figcaption|table|tr|dl|dt|dd)\b[^>]*>/gi, "\n\n");
  s = s.replace(/<[^>]+>/g, "");
  s = decodeEntities(s);

  const lines = s
    .split("\n")
    .map((line) => line.replace(/[ \t ]+/g, " ").trim());
  const out: string[] = [];
  for (const line of lines) {
    if (line === "" || line === "-") {
      if (out.length && out[out.length - 1] !== "") out.push("");
      continue;
    }
    // Keep list items together.
    if (line.startsWith("- ") && out.length && out[out.length - 1] === "" && out[out.length - 2]?.startsWith("- ")) {
      out.pop();
    }
    out.push(line);
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

/** Full markdown document for a rendered HTML page. */
export function pageToMarkdown(html: string, url: string): string {
  const { origin } = new URL(url);
  const title = extractTitle(html);
  const description = extractDescription(html);
  const body = htmlToMarkdown(extractMainHtml(html), { origin });
  const header = [
    "---",
    title ? `title: ${JSON.stringify(title)}` : undefined,
    description ? `description: ${JSON.stringify(description)}` : undefined,
    `url: ${url}`,
    "---",
  ]
    .filter(Boolean)
    .join("\n");
  return `${header}\n\n${body}`;
}

/** Short markdown body for 404 responses, so agents can recover. */
export function notFoundMarkdown(pathname: string, origin: string): string {
  const base = origin.replace(/\/$/, "");
  return [
    "# 404: Page not found",
    "",
    `There is no page at \`${pathname}\` on this site.`,
    "",
    "## Where to look next",
    "",
    `- [Home](${base}/)`,
    `- [Site index for AI agents (llms.txt)](${base}/llms.txt)`,
    `- [XML sitemap](${base}/sitemap.xml)`,
    `- [About Ambesh Kumar Tiwari](${base}/about)`,
    `- [Ventures](${base}/ventures)`,
    `- [Insights](${base}/insights)`,
    `- [Contact](${base}/contact)`,
    "",
    "Any page on this site can be fetched as Markdown by sending `Accept: text/markdown`.",
    "",
  ].join("\n");
}
