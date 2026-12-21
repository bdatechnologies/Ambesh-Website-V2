/**
 * Custom server entry. Wraps TanStack Start's default handler to make pages
 * readable for AI agents without changing what browsers receive:
 *
 * - `Accept: text/markdown` returns the page as Markdown (acceptmarkdown.com),
 *   with `Vary: Accept` so caches keep the HTML and Markdown variants apart.
 * - 404s for clients that do not ask for HTML get a short Markdown body that
 *   points to llms.txt and the sitemap. Browsers still get the normal 404 page.
 * - HTML pages advertise their Markdown variant with a `Link` header.
 */
import handler, { createServerEntry } from "@tanstack/react-start/server-entry";
import {
  MARKDOWN_CONTENT_TYPE,
  addVary,
  explicitlyAcceptsHtml,
  notFoundMarkdown,
  pageToMarkdown,
  prefersMarkdown,
} from "./lib/agent-markdown";
import { legacyImageRedirect, legacyRedirect } from "./lib/legacy-redirects";

type FetchArgs = Parameters<typeof handler.fetch>;

/**
 * Page routes only: skip server functions, API routes and files with an
 * extension. Only the framework's own `/_serverFn/` prefix is internal, so other
 * underscore paths (for example `/__probe`) still get the Markdown 404.
 */
export function isPagePath(pathname: string): boolean {
  if (pathname.startsWith("/_serverFn") || pathname.startsWith("/api/")) return false;
  return !/\.[a-z0-9]+$/i.test(pathname);
}

function withHeaders(res: Response, edit: (headers: Headers) => void): Response {
  const headers = new Headers(res.headers);
  edit(headers);
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

function markdownResponse(body: string, status: number, method: string, extra?: Headers): Response {
  const headers = new Headers();
  const cacheControl = extra?.get("cache-control");
  if (cacheControl) headers.set("Cache-Control", cacheControl);
  headers.set("Content-Type", MARKDOWN_CONTENT_TYPE);
  headers.set("Vary", "Accept, Accept-Encoding");
  headers.set("X-Content-Type-Options", "nosniff");
  return new Response(method === "HEAD" ? null : body, { status, headers });
}

async function serveMarkdown(args: FetchArgs, url: URL, method: string): Promise<Response> {
  const [request, ...rest] = args;
  const headers = new Headers(request.headers);
  headers.set("accept", "text/html");
  const htmlRequest = new Request(request.url, { method: "GET", headers, signal: request.signal });
  const res = await handler.fetch(htmlRequest, ...(rest as []));

  if (res.status === 404) {
    await res.body?.cancel();
    return markdownResponse(notFoundMarkdown(url.pathname, url.origin), 404, method);
  }
  const contentType = res.headers.get("content-type") ?? "";
  if (res.status >= 300 || !contentType.includes("text/html")) {
    return withHeaders(res, (h) => h.set("Vary", addVary(h.get("Vary"), "Accept")));
  }
  const html = await res.text();
  return markdownResponse(pageToMarkdown(html, url.href), res.status, method, res.headers);
}

export default createServerEntry({
  async fetch(...args: FetchArgs) {
    const [request] = args;
    const url = new URL(request.url);
    const method = request.method.toUpperCase();
    const accept = request.headers.get("accept");

    // Images that were renamed to descriptive file names.
    const renamedImage = method === "GET" || method === "HEAD" ? legacyImageRedirect(url.pathname) : null;
    if (renamedImage) {
      return new Response(null, {
        status: 301,
        headers: { Location: renamedImage + url.search, "Cache-Control": "public, max-age=31536000" },
      });
    }

    if ((method !== "GET" && method !== "HEAD") || !isPagePath(url.pathname)) {
      return handler.fetch(...args);
    }

    // Old WordPress addresses from the previous ambesh.com site.
    const moved = legacyRedirect(url.pathname);
    if (moved) {
      return new Response(null, {
        status: 301,
        headers: { Location: moved, "Cache-Control": "public, max-age=86400" },
      });
    }

    if (prefersMarkdown(accept)) return serveMarkdown(args, url, method);

    const res = await handler.fetch(...args);

    if (res.status === 404 && !explicitlyAcceptsHtml(accept)) {
      await res.body?.cancel();
      return markdownResponse(notFoundMarkdown(url.pathname, url.origin), 404, method);
    }

    return withHeaders(res, (h) => {
      h.set("Vary", addVary(h.get("Vary"), "Accept"));
      if ((h.get("content-type") ?? "").includes("text/html") && res.status < 300) {
        h.append("Link", `<${url.href}>; rel="alternate"; type="text/markdown"`);
      }
    });
  },
});
