import { createFileRoute } from "@tanstack/react-router";
import "@tanstack/react-start";
import { SITE_URL } from "@/lib/seo";
import { engagementPath, publishedEngagements } from "@/lib/engagements";

const PAGES: { path: string; priority: string; changefreq: string }[] = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/about", priority: "0.9", changefreq: "monthly" },
  { path: "/profile", priority: "0.9", changefreq: "monthly" },
  { path: "/why-ambesh", priority: "0.9", changefreq: "monthly" },
  { path: "/training", priority: "0.9", changefreq: "monthly" },
  { path: "/book", priority: "0.8", changefreq: "monthly" },
  { path: "/wall-of-love", priority: "0.7", changefreq: "weekly" },
  { path: "/ventures", priority: "0.7", changefreq: "monthly" },
  { path: "/insights", priority: "0.7", changefreq: "weekly" },
  { path: "/podcast", priority: "0.7", changefreq: "weekly" },
  { path: "/contact", priority: "0.7", changefreq: "yearly" },
  { path: "/privacy", priority: "0.3", changefreq: "yearly" },
  { path: "/terms", priority: "0.3", changefreq: "yearly" },
  { path: "/refund", priority: "0.3", changefreq: "yearly" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const lastmod = new Date().toISOString().slice(0, 10);
        // The engagement library and its pages are listed only once approved.
        const published = publishedEngagements();
        const pages = [
          ...PAGES,
          ...(published.length
            ? [
                { path: "/work", priority: "0.8", changefreq: "monthly" },
                ...published.map((e) => ({
                  path: engagementPath(e.slug),
                  priority: "0.7",
                  changefreq: "yearly",
                })),
              ]
            : []),
        ];
        const urls = pages.map(
          (p) => `  <url>
    <loc>${SITE_URL}${p.path === "/" ? "" : p.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`,
        ).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
