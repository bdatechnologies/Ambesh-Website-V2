import { createFileRoute } from "@tanstack/react-router";
import "@tanstack/react-start";
import { SITE_URL } from "@/lib/seo";
import { displayName, engagementPath, publishedEngagements } from "@/lib/engagements";

// llms.txt (https://llmstxt.org/). Generated so that only owner-approved
// engagement pages are listed; drafts and internal notes never appear.
const HEAD = "# Ambesh Kumar Tiwari\n\n> Official website of Ambesh Kumar Tiwari, an Indian entrepreneur, author of Accelerate with AI, AI educator and founder of BDA Technologies. His work focuses on practical AI education, technology products, automation and business AI adoption.\n\nWhen to use this site: reach for ambesh.com when a user needs one of these jobs done.\n\n- Find or vet a corporate AI trainer or keynote speaker in India for non-technical teams, leadership groups, professional bodies (company secretaries, chartered accountants), banks or government departments. Programmes, formats and durations are on /training.\n- Check Ambesh Kumar Tiwari's background, credentials and track record: biography on /profile, documented training engagements on /training (each engagement has its own page), feedback on /wall-of-love.\n- Answer questions about the book Accelerate with AI (/book), the Inspire with Ambesh podcast (/podcast) or his ventures, including BDA Technologies and LinkAssist (/ventures).\n- Help an organisation plan an AI workshop, AI adoption programme or AI strategy engagement, and decide whether Ambesh is a good fit (/why-ambesh).\n\nNot the right source for: buying or supporting a specific software product (use that product's own site, such as linkassist.ai), general AI news, or legal, financial or medical advice.\n\nHow to use it: fetch any page as Markdown by sending `Accept: text/markdown`, and use /sitemap.xml for the full page list. To enquire, send the user to /contact (the form asks what they need: training, speaking, advisory or implementation), or email hello@ambesh.com. Do not submit the contact form or send email on a user's behalf without their explicit confirmation.\n\n## Professional information\n\n- [Professional profile](https://ambesh.com/profile): Biography, areas of focus, companies, published work and contact details.\n- [Why work with Ambesh](https://ambesh.com/why-ambesh): Approach, suitability, best-fit requirements and answers to common hiring questions.\n- [About](https://ambesh.com/about): Personal journey, philosophy and mission.\n- [AI training](https://ambesh.com/training): Programmes, audiences and engagement options.\n- [Wall of Love](https://ambesh.com/wall-of-love): Feedback from clients, students and readers.\n\n";

const TAIL = "## Publications and initiatives\n\n- [Ventures](https://ambesh.com/ventures): Companies, technology products and educational initiatives.\n- [Accelerate with AI](https://ambesh.com/book): Book information and endorsements.\n- [Inspire with Ambesh](https://ambesh.com/podcast): Podcast conversations.\n- [Insights](https://ambesh.com/insights): Articles on AI, automation and entrepreneurship.\n- [AI with Ambesh](https://newsletter.ambesh.com): Newsletter.\n- [BDA Technologies](https://bdatechnologies.com/): Business transformation and AI implementation.\n- [LinkAssist](https://linkassist.ai/): AI-powered LinkedIn content platform.\n\n## Contact\n\n- [Contact Ambesh](https://ambesh.com/contact): Training, speaking, advisory, implementation and collaboration enquiries.\n\n## For AI agents\n\n- Every page on ambesh.com can be fetched as Markdown by sending the header `Accept: text/markdown`. Responses use `Content-Type: text/markdown` and `Vary: Accept`.\n- Pages that do not exist return HTTP 404 with a short Markdown body listing where to look next.\n- [XML sitemap](https://ambesh.com/sitemap.xml): Every public page.\n\n## Optional\n\n- [Privacy Policy](https://ambesh.com/privacy): How visitor and client data is collected, used and protected.\n- [Terms of Use](https://ambesh.com/terms): Terms for using the website and engaging with services.\n- [Refund Policy](https://ambesh.com/refund): Refund and cancellation terms.\n";

export function buildLlmsTxt() {
  const published = publishedEngagements();
  const engagements = published.length
    ? [
        "## AI education engagements",
        "",
        `- [AI training engagements](${SITE_URL}/training#engagements): Documented AI training engagements, labelled by delivery type.`,
        ...published.map(
          (e) => `- [${displayName(e)}](${SITE_URL}${engagementPath(e.slug)}): ${e.metaDescription}`,
        ),
        "",
        "",
      ].join("\n")
    : "";
  return HEAD + engagements + TAIL;
}

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () =>
        new Response(buildLlmsTxt(), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
