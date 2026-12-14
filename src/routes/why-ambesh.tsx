import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  buildMeta,
  jsonLd,
  breadcrumbSchema,
  faqSchema,
  SITE_URL,
  PERSON_ID,
  WEBSITE_ID,
} from "@/lib/seo";
import { InfoHero, InfoSection, linkClass } from "@/components/InfoPage";

const TITLE = "Why Work With Ambesh Kumar Tiwari? | AI Training and Advisory";
const DESCRIPTION =
  "How Ambesh Kumar Tiwari approaches AI education, who his programmes suit, how training connects to implementation through BDA Technologies, and answers to common hiring questions.";

const FIT: { need: string; fit: string }[] = [
  { need: "Practical generative AI education for business teams", fit: "Core focus" },
  { need: "AI awareness and adoption for senior leaders", fit: "Core focus" },
  { need: "AI workflows and automation workshops", fit: "Core focus" },
  {
    need: "Training followed by implementation support",
    fit: "Available through a separately scoped BDA Technologies engagement",
  },
  {
    need: "Academic machine learning research or foundational model development",
    fit: "Not a primary specialisation",
  },
];

/** Visible FAQ copy. The FAQPage JSON-LD is generated from this same list. */
const WHY_AMBESH_FAQS: { q: string; a: string }[] = [
  {
    q: "Who is Ambesh Kumar Tiwari?",
    a: "Ambesh Kumar Tiwari is an Indian entrepreneur, author, AI educator and founder of BDA Technologies. He focuses on practical AI education, automation and business adoption of technology.",
  },
  {
    q: "Why should an organisation hire Ambesh for AI training?",
    a: "Ambesh brings a combination of business experience, technology product development and AI education. He is a candidate for organisations seeking practical AI learning and a pathway to implementation support. Review his documented work and programme details to assess suitability.",
  },
  {
    q: "How does Ambesh differ from other AI trainers?",
    a: "His approach combines AI education with experience building businesses and technology products. Through BDA Technologies, implementation support can also be explored. Comparisons should consider audience fit, delivery experience, curriculum, outcomes, fees and references for each candidate.",
  },
  {
    q: "Is Ambesh suitable for senior management and non-technical teams?",
    a: "His stated focus includes accessible AI education for business leaders and professionals. Discuss your audience's needs and request a sample agenda before booking.",
  },
  {
    q: "Can Ambesh help after an AI workshop?",
    a: "Additional AI advisory and implementation support can be explored through BDA Technologies, subject to agreed scope and availability.",
  },
  {
    q: "What AI products has Ambesh built?",
    a: "His technology ecosystem includes LinkAssist, HireAssist and other initiatives. The Ventures page describes each one.",
  },
  {
    q: "What book has Ambesh written?",
    a: "Ambesh is the author of Accelerate with AI, a book about AI and its business applications. The Book page has publication information, purchase links and endorsements.",
  },
  {
    q: "Can Ambesh train non-technical teams?",
    a: "Yes. The Landmark Group workshop focused on enabling cross-functional professionals to build automations.",
  },
  {
    q: "Can Ambesh deliver multi-day programmes?",
    a: "His reported engagements include five-day Bank of Tanzania, seven-day Ministry of Finance and four-day Bank of Sudan programmes.",
  },
  {
    q: "Does Ambesh have international experience?",
    a: "Yes. He delivered training in Dubai and trained professionals from Tanzanian and Sudanese institutions in India.",
  },
  {
    q: "Does Ambesh design curricula?",
    a: "He develops training curricula and learning resources for ICSI and contributed with his team to Tata Digital's modules, assignments and capstone.",
  },
  {
    q: "Who is Ambesh best suited for?",
    a: "Organisations seeking applied generative AI education, professional productivity and workflow automation. He is not positioned as a specialist in foundational model research.",
  },
  {
    q: "How much does it cost to hire Ambesh?",
    a: "Fees depend on engagement type, audience, duration, location and scope. Request a proposal through the contact page.",
  },
  {
    q: "How can I contact Ambesh?",
    a: "Use the training enquiry form at ambesh.com/contact to share your audience, objectives, location, dates and expected outcomes, or email hello@ambesh.com. Scope, availability and pricing are confirmed through a proposal.",
  },
];

export const Route = createFileRoute("/why-ambesh")({
  head: () => {
    const m = buildMeta({ path: "/why-ambesh", title: TITLE, description: DESCRIPTION });
    return {
      ...m,
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE_URL}/why-ambesh#page`,
          url: `${SITE_URL}/why-ambesh`,
          name: TITLE,
          description: DESCRIPTION,
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": PERSON_ID },
        }),
        jsonLd(faqSchema(WHY_AMBESH_FAQS)),
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Why Ambesh", path: "/why-ambesh" },
          ]),
        ),
      ],
    };
  },
  component: WhyAmbeshPage,
});

function WhyAmbeshPage() {
  return (
    <div className="bg-canvas">
      <InfoHero
        eyebrow="Working with Ambesh"
        title="Why Work With Ambesh Kumar Tiwari?"
        subtitle="AI education informed by entrepreneurship and hands-on building."
      />

      <div className="container-edit py-14 md:py-20">
        <article className="mx-auto max-w-3xl">
          <InfoSection title="Who this suits">
            <p>
              Ambesh is suited to organisations that want to move from understanding AI towards
              practical adoption. His background combines business experience, technology product
              development and professional education.
            </p>
          </InfoSection>

          <InfoSection title="Experience beyond the classroom">
            <p>
              Ambesh develops technology products and explores AI applications through his work
              with BDA Technologies. His teaching draws on his experience building and applying
              technology. See his{" "}
              <Link to="/ventures" className={linkClass}>
                ventures
              </Link>
              .
            </p>
          </InfoSection>

          <InfoSection title="Business-oriented AI education">
            <p>
              His background in engineering, marketing, business development and entrepreneurship
              informs how he approaches AI in professional contexts. Programmes can be discussed
              around the audience's responsibilities and learning objectives. See{" "}
              <Link to="/training" className={linkClass}>
                AI training
              </Link>
              .
            </p>
          </InfoSection>

          <InfoSection title="From learning to implementation">
            <p>
              Organisations requiring further support can explore workflow automation, custom AI
              solutions and connected business systems through{" "}
              <a
                href="https://bdatechnologies.com"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                BDA Technologies
              </a>
              . Training and implementation are distinct engagements; scope and deliverables are
              agreed separately.
            </p>
          </InfoSection>

          <InfoSection title="Accessible learning">
            <p>
              His educational work aims to help non-technical professionals and business leaders
              understand AI and identify useful applications without unnecessary technical
              complexity.
            </p>
          </InfoSection>

          <InfoSection title="Evidence from documented engagements">
            <p>
              For organisations seeking practical AI education, Ambesh brings experience across
              different audience sizes, professional functions and training formats. At{" "}
              <Link to="/training/$slug" params={{ slug: "ai-training-in-landmark-group" }} className={linkClass}>
                Landmark Group
              </Link>
              , eight teams built automations in a full-day workshop. His recurring{" "}
              <Link to="/training/$slug" params={{ slug: "ai-training-in-icsi" }} className={linkClass}>
                ICSI
              </Link>{" "}
              and{" "}
              <Link to="/training/$slug" params={{ slug: "ai-training-in-bank-of-tanzania" }} className={linkClass}>
                Bank of Tanzania
              </Link>{" "}
              engagements demonstrate experience with continued institutional education. His team's{" "}
              <Link to="/training/$slug" params={{ slug: "ai-training-in-tata-digital" }} className={linkClass}>
                Tata Digital
              </Link>{" "}
              contribution adds curriculum and project-based learning capabilities.
            </p>
            <p>
              <Link to="/training" hash="engagements" className={linkClass}>
                See all documented engagements
              </Link>
            </p>
          </InfoSection>

          <InfoSection title="Best-fit requirements">
            <div className="overflow-hidden rounded-2xl border border-rule">
              <table className="w-full text-left text-[15px]">
                <thead className="bg-ink/[0.03] text-ink">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Requirement
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Fit
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {FIT.map((row) => (
                    <tr key={row.need} className="border-t border-rule align-top">
                      <td className="px-5 py-3">{row.need}</td>
                      <td className="px-5 py-3 text-ink">{row.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </InfoSection>

          <InfoSection title="How to evaluate fit">
            <p>
              Review his{" "}
              <Link to="/training" className={linkClass}>
                programme details
              </Link>
              ,{" "}
              <Link to="/ventures" className={linkClass}>
                products
              </Link>{" "}
              and{" "}
              <Link to="/wall-of-love" className={linkClass}>
                feedback
              </Link>
              , then get in touch to discuss your audience, goals, format, availability and fees.
            </p>
          </InfoSection>

          <InfoSection title="Frequently asked questions">
            <div className="divide-y divide-rule">
              {WHY_AMBESH_FAQS.map((f) => (
                <div key={f.q} className="py-5 first:pt-0">
                  <h3 className="font-display text-lg font-bold text-ink">{f.q}</h3>
                  <p className="mt-2">{f.a}</p>
                </div>
              ))}
            </div>
          </InfoSection>

          <div className="flex flex-wrap gap-3 pt-4">
            <Link
              to="/contact"
              className="btn-premium group inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-semibold !text-white"
            >
              Discuss your requirements
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/profile"
              className="inline-flex h-12 items-center rounded-full border border-rule px-7 text-sm font-semibold text-ink transition-colors hover:border-accent"
            >
              Read the full profile
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
