import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { buildMeta, jsonLd, breadcrumbSchema, SITE_URL } from "@/lib/seo";
import { usePageContent } from "@/hooks/use-page-content";
import { getPageContent } from "@/lib/supabase";
import { EXACT_DEFAULT_PRIVACY_CONTENT } from "@/lib/cms-defaults";

export const Route = createFileRoute("/privacy")({
  loader: async () => {
    return await getPageContent("privacy");
  },
  head: () => {
    const m = buildMeta({
      path: "/privacy",
      title: "Privacy Policy - Ambesh Kumar Tiwari",
      description:
        "Privacy Policy for ambeshtiwari.com explaining what data is collected, how it is used, stored and protected under Indian law (DPDP Act, 2023).",
      keywords: "privacy policy, data protection, DPDP Act India, Ambesh Tiwari privacy",
    });
    return {
      ...m,
      scripts: [
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy" },
          ]),
        ),
      ],
    };
  },
  component: PrivacyPage,
});

function PrivacyPage() {
  const loaderData = Route.useLoaderData();
  const content = usePageContent("privacy", EXACT_DEFAULT_PRIVACY_CONTENT, loaderData);

  const header = content.header || EXACT_DEFAULT_PRIVACY_CONTENT.header;
  const intro = content.intro || EXACT_DEFAULT_PRIVACY_CONTENT.intro;
  const clauses = content.clauses || EXACT_DEFAULT_PRIVACY_CONTENT.clauses;
  const officer = content.officer || EXACT_DEFAULT_PRIVACY_CONTENT.officer;

  return (
    <div className="bg-canvas">
      <section className="hero-tint relative isolate overflow-hidden bg-premium-side-gradient pt-24 pb-12 md:pt-32">
        <div className="home-grid-light pointer-events-none absolute inset-0" aria-hidden />
        <div className="container-edit relative">
          <Reveal eager>
            <p className="eyebrow flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5" /> {header.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tighter text-ink md:text-6xl">
              {header.title}
            </h1>
            <p className="mt-4 text-sm text-ink-muted">Last updated: {header.last_updated}</p>
          </Reveal>
        </div>
      </section>

      <section className="container-edit pb-24">
        <article className="prose-legal mx-auto max-w-3xl space-y-8 text-[15px] leading-[1.75] text-ink-soft">
          <LegalIntro>
            {intro.intro_text}
          </LegalIntro>

          <Section title={clauses.sec1_title || "1. Information we collect"}>
            <p>{clauses.sec1_body}</p>
          </Section>

          <Section title={clauses.sec2_title || "2. How we use your information"}>
            <p>{clauses.sec2_body}</p>
          </Section>

          <Section title={clauses.sec3_title || "3. Legal basis (DPDP Act, 2023)"}>
            <p>{clauses.sec3_body}</p>
          </Section>

          <Section title={clauses.sec4_title || "4. Sharing and disclosure"}>
            <p>{clauses.sec4_body}</p>
            <p>
              Website forms are delivered to us by email through FormSubmit (formsubmit.co), which
              receives what you enter in order to pass it on.
            </p>
          </Section>

          <Section title={clauses.sec5_title || "5. Data storage and security"}>
            <p>{clauses.sec5_body}</p>
          </Section>

          <Section title={clauses.sec6_title || "6. Data retention"}>
            <p>{clauses.sec6_body}</p>
          </Section>

          <Section title={clauses.sec7_title || "7. Your rights under the DPDP Act"}>
            <p>{clauses.sec7_body}</p>
          </Section>

          <Section title={clauses.sec8_title || "8. Third-party links"}>
            <p>{clauses.sec8_body}</p>
          </Section>

          <Section title={clauses.sec9_title || "9. Children"}>
            <p>{clauses.sec9_body}</p>
          </Section>

          <Section title={officer.sec10_title || "10. Grievance officer"}>
            <p>{officer.sec10_intro || "In accordance with the Information Technology Act, 2000 and the DPDP Act, 2023, the Grievance Officer for this website is:"}</p>
            <p className="rounded-lg custom-theme-card-static p-4">
              <strong>{officer.name}</strong>
              <br />
              {officer.company}
              <br />
              Email:{" "}
              <a href={`mailto:${officer.email}`} className="underline">
                {officer.email}
              </a>
            </p>
            <p>{officer.sla}</p>
          </Section>

          <Section title={clauses.sec11_title || "11. Changes to this policy"}>
            <p>{clauses.sec11_body}</p>
          </Section>

          <Section title={clauses.sec12_title || "12. Governing law and jurisdiction"}>
            <p>{clauses.sec12_body}</p>
          </Section>

          <Section title="13. Analytics and cookies">
            <p>
              We use Google Analytics 4 and Microsoft Clarity, loaded through Google Tag Manager, to
              understand how this website is used. They record pages viewed, clicks, scrolling,
              device and browser details, approximate location, the referring site and actions such
              as sending a form or clicking a WhatsApp or email link. Clarity also produces heatmaps
              and session replays, with form fields masked. We do not send names, email addresses,
              phone numbers or message text to Google Analytics.
            </p>
            <p>
              These tools set cookies such as _ga (Google Analytics) and _clck and _clsk (Clarity).
              Visitors in Europe, including the European Economic Area, the United Kingdom and
              Switzerland, are asked first: analytics and advertising cookies stay off until they
              allow them, and no note of how they found us is kept until they have chosen.
              Elsewhere both are on when you visit and no banner is shown. Wherever you are, you can
              change your choice at any time under &quot;Cookie settings&quot; at the foot of any page.
              Unless you reject analytics, the website also keeps a note in your browser&apos;s local
              storage of how you first and last found us, and includes it when you submit a form. If
              you reject advertising cookies, ad click identifiers are left out.
            </p>
            <p>
              Where advertising cookies are on, we also use AdsAssist, our group&apos;s ad and lead
              tracking service. It records pages viewed, clicks, the ad or link that brought you and
              what you type into our forms, including your name, email address, phone number and
              message, even if you do not send the form. It sets the _aa_did, _aa_attr and
              _aa_consent cookies. It does not load when advertising is off.
            </p>
            <p>
              Where advertising cookies are on, we also use the Meta Pixel. It tells Meta which pages
              you view and when you send an enquiry, so we can measure and show our ads on Facebook
              and Instagram. It sets cookies such as _fbp. We do not pass it what you type.
            </p>
            <p>
              You can block or delete cookies in your browser settings. See how{" "}
              <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="underline">
                Google
              </a>{" "}
              and{" "}
              <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer" className="underline">
                Microsoft
              </a>{" "}
              handle this data.
            </p>
          </Section>
        </article>
      </section>
    </div>
  );
}

function LegalIntro({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl custom-theme-card-static p-6 text-[15px] leading-[1.7]">
      {children}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h2 className="font-display text-xl font-bold tracking-tight text-ink md:text-2xl">
        {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
