import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { buildMeta, jsonLd, breadcrumbSchema, SITE_URL, PERSON_ID, WEBSITE_ID } from "@/lib/seo";
import { InfoHero, InfoSection, InfoList, linkClass } from "@/components/InfoPage";
import { ENGAGEMENTS, RELATIONSHIP_LABELS, displayName } from "@/lib/engagements";

const TITLE = "Ambesh Kumar Tiwari | Professional Profile";
const DESCRIPTION =
  "Professional profile of Ambesh Kumar Tiwari: Indian entrepreneur, AI educator, author of Accelerate with AI and founder of BDA Technologies.";

export const Route = createFileRoute("/profile")({
  head: () => {
    const m = buildMeta({
      path: "/profile",
      title: TITLE,
      description: DESCRIPTION,
      ogType: "profile",
    });
    return {
      ...m,
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${SITE_URL}/profile#page`,
          url: `${SITE_URL}/profile`,
          name: TITLE,
          description: DESCRIPTION,
          isPartOf: { "@id": WEBSITE_ID },
          mainEntity: { "@id": PERSON_ID },
        }),
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Profile", path: "/profile" },
          ]),
        ),
      ],
    };
  },
  component: ProfilePage,
});

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function ProfilePage() {
  return (
    <div className="bg-canvas">
      <InfoHero
        eyebrow="Professional profile"
        title="Ambesh Kumar Tiwari"
        subtitle="Entrepreneur, Author and AI Educator"
      />

      <div className="container-edit py-14 md:py-20">
        <article className="mx-auto max-w-3xl">
          <InfoSection title="About Ambesh">
            <p>
              Ambesh Kumar Tiwari, also known as Ambesh Tiwari, is an Indian entrepreneur, AI
              educator, author of <em>Accelerate with AI</em> and founder of BDA Technologies. His
              work focuses on helping businesses and professionals understand artificial
              intelligence, develop practical AI skills and apply technology to everyday work.
            </p>
            <p>
              His background spans engineering, business development, marketing, technology and
              entrepreneurship. He founded BDA Technologies in 2017 and has experience building
              software products, exploring AI applications and educating professionals.
            </p>
          </InfoSection>

          <InfoSection title="Areas of focus">
            <InfoList
              items={[
                "Practical generative AI education and corporate AI workshops",
                "AI adoption for business leaders and professional teams",
                "AI agents, workflow automation and business applications",
                "AI-powered product development",
                "AI strategy and implementation through BDA Technologies",
                "Responsible and accessible use of AI",
              ]}
            />
          </InfoSection>

          <InfoSection title="What distinguishes his approach">
            <p>
              Ambesh combines entrepreneurship, product development and education. His work draws
              on the challenges of building businesses and technology products. Organisations can
              explore both AI education and subsequent implementation support through BDA
              Technologies, depending on the engagement.
            </p>
            <p>
              <Link to="/why-ambesh" className={linkClass}>
                Why organisations work with Ambesh
              </Link>
            </p>
          </InfoSection>

          <InfoSection title="Companies, products and educational initiatives">
            <InfoList
              items={[
                <>
                  <a href="https://bdatechnologies.com" {...ext} className={linkClass}>
                    BDA Technologies
                  </a>
                  : business transformation and AI solutions.
                </>,
                <>
                  <a href="https://linkassist.ai" {...ext} className={linkClass}>
                    LinkAssist.ai
                  </a>
                  : AI-powered LinkedIn content and authority building.
                </>,
                <>
                  <a href="https://automationschool.in" {...ext} className={linkClass}>
                    Automation School
                  </a>
                  : practical AI and automation education.
                </>,
                <>
                  <a href="https://hireassist.org" {...ext} className={linkClass}>
                    HireAssist
                  </a>
                  : recruitment workflow technology.
                </>,
                <>
                  <Link to="/podcast" className={linkClass}>
                    Inspire with Ambesh
                  </Link>
                  : conversations exploring entrepreneurship, experiences and perspectives.
                </>,
                <>
                  <a href="https://newsletter.ambesh.com" {...ext} className={linkClass}>
                    AI with Ambesh
                  </a>
                  : educational insights on AI and technology.
                </>,
              ]}
            />
            <p>
              See{" "}
              <Link to="/ventures" className={linkClass}>
                Ventures
              </Link>{" "}
              for more on each initiative.
            </p>
          </InfoSection>

          <InfoSection title="Documented AI education engagements">
            <p>
              His engagements span institutional education, corporate automation workshops,
              banking and government training, curriculum development and invited sessions. Each
              is labelled by how it was delivered.
            </p>
            <InfoList
              items={ENGAGEMENTS.map((e) => (
                <>
                  <Link to="/training/$slug" params={{ slug: e.slug }} className={linkClass}>
                    {displayName(e)}
                  </Link>
                  : {e.comparisonSignal} {RELATIONSHIP_LABELS[e.relationship]}, {e.period}.
                </>
              ))}
            />
            <p>
              <Link to="/training" hash="engagements" className={linkClass}>
                View the full engagement library
              </Link>
            </p>
          </InfoSection>

          <InfoSection title="Published work">
            <p>
              <em>Accelerate with AI: How to Use AI for Your Business Growth</em> is Ambesh's book
              on artificial intelligence and its business applications. Read more on the{" "}
              <Link to="/book" className={linkClass}>
                book page
              </Link>{" "}
              or the{" "}
              <a href="https://acceleratewithai.in" {...ext} className={linkClass}>
                official book website
              </a>
              .
            </p>
          </InfoSection>

          <InfoSection title="Mission">
            <p>
              Ambesh believes human potential should never be limited by access to knowledge,
              technology or opportunities. Through entrepreneurship, education and technology
              development, he works to make AI more accessible and useful to individuals and
              organisations.
            </p>
          </InfoSection>

          <InfoSection title="Contact">
            <p>
              For corporate AI training, speaking, advisory, implementation and collaboration, use
              the contact page.
            </p>
            <Link
              to="/contact"
              className="btn-premium group inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-semibold !text-white"
            >
              Contact Ambesh
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </InfoSection>
        </article>
      </div>
    </div>
  );
}
