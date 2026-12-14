/**
 * AI training engagements, shown on /training and at /training/{slug}.
 *
 * Public copy only. Internal verification notes and evidence checklists are
 * deliberately NOT stored here: this file ships in the site bundle, and those
 * notes must never appear in HTML, JSON-LD, APIs or llms.txt.
 *
 * Publication gate: an engagement stays `published: false` until the owner
 * has approved every claim and attached available evidence. Draft pages are
 * reachable for review but are `noindex`, left out of the sitemap, llms.txt
 * and the library's structured data, and show empty photo/evidence slots.
 */

export type Relationship = "personal" | "partner" | "team" | "guest";

export const RELATIONSHIP_LABELS: Record<Relationship, string> = {
  personal: "Personal delivery",
  partner: "Partner-led delivery",
  team: "Team contribution",
  guest: "Guest speaking",
};

export type EngagementPhoto = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type Engagement = {
  slug: string;
  /** Former /work/{legacySlug} address; permanently redirected to the new page. */
  legacySlug?: string;
  organisation: string;
  /** Short label used on cards when the full name is long. */
  shortName?: string;
  relationship: Relationship;
  /** e.g. "Through NetCom". Shown as a label, never implies employment. */
  deliveryPartner?: string;
  period: string;
  location: string;
  format: string;
  headline: string;
  body: string[];
  highlights: string[];
  comparisonSignal: string;
  seoTitle: string;
  metaDescription: string;
  photos: EngagementPhoto[];
  evidenceLinks: { label: string; url: string }[];
  published: boolean;
  lastUpdated: string;
};

export const ENGAGEMENTS: Engagement[] = [
  {
    slug: "training-in-icsi",
    legacySlug: "icsi-ai-training",
    organisation: "Institute of Company Secretaries of India (ICSI)",
    shortName: "ICSI",
    relationship: "personal",
    period: "2023–2026",
    location: "India",
    format: "Recurring institutional education",
    headline: "Empowering company secretaries with AI",
    body: [
      "Since 2023, Ambesh Kumar Tiwari has conducted more than ten AI sessions for the Institute of Company Secretaries of India (ICSI), reaching a reported 3,000+ professionals. His engagements include NIRC, the Punjab and Bareilly chapters and the headquarters. He has trained more than 30 Deputy Directors from the headquarters.",
      "He plans training curricula and shares handbooks and study materials after sessions. His approach prioritises hands-on professional applications over demonstrations of new tools. Repeated invitations provide evidence of continuing institutional engagement.",
    ],
    highlights: [
      "10+ sessions",
      "3,000+ reported professionals",
      "30+ Deputy Directors",
      "Curriculum and learning resources",
    ],
    comparisonSignal: "AI training for company secretaries and senior institutional officials.",
    seoTitle: "ICSI | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Since 2023, Ambesh Kumar Tiwari has conducted more than ten AI sessions for the Institute of Company Secretaries of India (ICSI), reaching a reported 3,000+ professionals.",
    photos: [],
    evidenceLinks: [],
    published: false,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "training-in-landmark-group",
    legacySlug: "landmark-group-ai-training",
    organisation: "Landmark Group",
    relationship: "partner",
    deliveryPartner: "Through NetCom",
    period: "October 2025",
    location: "Dubai, UAE",
    format: "Eight-hour, in-person workshop",
    headline: "Empowering non-technical teams to build with AI",
    body: [
      "Ambesh delivered an eight-hour, in-person workshop at Landmark Group's Dubai office through NetCom. More than 50 professionals from marketing, product, media, communications and finance participated. The objective was to improve productivity by enabling non-technical teams to use AI and automate tasks.",
      "The workshop primarily focused on n8n. Participants formed eight teams, each using a business use case of its own to build a working automation during the session.",
    ],
    highlights: ["50+ participants", "8 hours", "Five functions", "Eight team-built automations"],
    comparisonSignal: "Hands-on n8n training for cross-functional non-technical teams.",
    seoTitle: "Landmark Group | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Ambesh delivered an eight-hour, in-person workshop at Landmark Group's Dubai office through NetCom.",
    photos: [
      {
        src: "/training/landmark-group-dubai.webp",
        alt: "Workshop participants with Ambesh Kumar Tiwari at Landmark Group's office in Dubai",
        caption: "Landmark Group workshop, Dubai, October 2025.",
        width: 900,
        height: 675,
      },
    ],
    evidenceLinks: [],
    published: false,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "training-in-bank-of-tanzania",
    legacySlug: "bank-of-tanzania-ai-training",
    organisation: "Bank of Tanzania",
    relationship: "partner",
    deliveryPartner: "Through Traincrest",
    period: "2024, 2025 and 2026",
    location: "Gurugram, India",
    format: "Recurring five-day programme",
    headline: "Building AI capabilities in central banking",
    body: [
      "Ambesh delivered recurring five-day AI training programmes for Bank of Tanzania professionals through Traincrest. Small batches of five to six participants included IT, support and finance professionals.",
      "The programmes focused on AI awareness, hands-on tool use, productivity and identifying opportunities for organisational AI implementation.",
    ],
    highlights: [
      "Recurring over three calendar years",
      "Five days per programme",
      "Five to six participants per batch",
    ],
    comparisonSignal: "Multi-day AI adoption education for banking professionals.",
    seoTitle: "Bank of Tanzania | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Ambesh delivered recurring five-day AI training programmes for Bank of Tanzania professionals through Traincrest.",
    photos: [],
    evidenceLinks: [],
    published: false,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "training-in-ministry-of-finance-tanzania",
    legacySlug: "ministry-of-finance-tanzania-ai-training",
    organisation: "Ministry of Finance, Tanzania",
    shortName: "Ministry of Finance",
    relationship: "partner",
    deliveryPartner: "Through Traincrest",
    period: "2024",
    location: "Gurugram, India",
    format: "Seven-day programme",
    headline: "Preparing government professionals for AI adoption",
    body: [
      "Ambesh delivered a seven-day AI programme for five professionals from Tanzania's Ministry of Finance, through Traincrest. The audience included IT support and data analytics professionals.",
      "The programme focused on AI awareness, adoption and productivity, with practical learning tailored to professional responsibilities.",
    ],
    highlights: ["Seven days", "Five participants", "IT support and data analytics"],
    comparisonSignal: "Intensive AI education for public-sector professionals.",
    seoTitle: "Ministry of Finance, Tanzania | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Ambesh delivered a seven-day AI programme for five professionals from Tanzania's Ministry of Finance, through Traincrest.",
    photos: [
      {
        src: "/training/ministry-of-finance-tanzania.webp",
        alt: "Professionals from Tanzania's Ministry of Finance with Ambesh Kumar Tiwari during their AI programme in Gurugram",
        caption: "Ministry of Finance, Tanzania programme, Gurugram, 2024.",
        width: 900,
        height: 675,
      },
    ],
    evidenceLinks: [],
    published: false,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "training-in-tata-digital",
    legacySlug: "tata-digital-ai-curriculum",
    organisation: "Tata Digital",
    relationship: "team",
    period: "Date to be confirmed",
    location: "Online",
    format: "Curriculum, assignments and learner support",
    headline: "Developing practical AI learning experiences",
    body: [
      "Ambesh and his team worked directly with Tata Digital to support an online AI learning programme associated with Tata Neu. The engagement supported a reported 100+ mid-level professionals.",
      "The team prepared training modules and assignments across the modules, contributed to the capstone project and provided ongoing learning support, mainly on weekends.",
    ],
    highlights: [
      "100+ learners supported",
      "Curriculum and assignments",
      "Capstone project",
      "Learner support",
    ],
    comparisonSignal: "Enterprise instructional design and project-based AI education.",
    seoTitle: "Tata Digital | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Ambesh and his team worked directly with Tata Digital to support an online AI learning programme associated with Tata Neu.",
    photos: [],
    evidenceLinks: [],
    published: false,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "training-in-ieee",
    legacySlug: "ieee-vizag-ai-session",
    organisation: "IEEE, Visakhapatnam",
    shortName: "IEEE",
    relationship: "guest",
    period: "2023",
    location: "Online",
    format: "Invited speaker and trainer",
    headline: "Exploring AI applications for engineers",
    body: [
      "Ambesh was invited by IEEE, Visakhapatnam, to deliver an online session on how engineers can use AI in 2023. The audience primarily included IIT Delhi researchers and students, according to Ambesh.",
      "The session focused on AI applications for engineers. It was a single invited engagement.",
    ],
    highlights: ["Invited speaker and trainer", "Engineering and research audience", "One online session"],
    comparisonSignal: "AI education for engineers and researchers.",
    seoTitle: "IEEE | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Ambesh was invited by IEEE, Visakhapatnam, to deliver an online session on how engineers can use AI in 2023.",
    photos: [],
    evidenceLinks: [],
    published: false,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "training-in-iferp",
    legacySlug: "iferp-ai-training",
    organisation: "IFERP (Institute For Engineering Research and Publication)",
    shortName: "IFERP",
    relationship: "guest",
    period: "2023–2024",
    location: "Online",
    format: "Invited speaker and trainer",
    headline: "Making AI accessible to the research community",
    body: [
      "Ambesh delivered AI-focused online sessions for members of IFERP (Institute For Engineering Research and Publication) during 2023 and 2024 as an invited speaker and trainer.",
      "He reports two to three engagements and attendance of more than 1,000 participants. The sessions focused on artificial intelligence.",
    ],
    highlights: ["2–3 engagements", "1,000+ reported participants", "Two calendar years"],
    comparisonSignal: "Large-scale online AI education for professional and research communities.",
    seoTitle: "IFERP | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Ambesh delivered AI-focused online sessions for members of IFERP (Institute For Engineering Research and Publication) during 2023 and 2024 as an invited speaker and trainer.",
    photos: [],
    evidenceLinks: [],
    published: false,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "training-in-growth-school",
    legacySlug: "growth-school-gen-ai-b2b",
    organisation: "Growth School",
    relationship: "guest",
    period: "2024",
    location: "Online",
    format: "Live guest session",
    headline: "Exploring generative AI for B2B businesses",
    body: [
      "Ambesh was invited by Growth School as a mentor to deliver a live guest training session on Gen AI in B2B Business in 2024. The session reached a reported 200+ participants from the Growth School community.",
      "The session focused on applications of artificial intelligence in B2B business. This was one guest session, not an ongoing mentorship programme.",
    ],
    highlights: ["200+ reported participants", "One live guest session", "Direct invitation"],
    comparisonSignal: "Commercial applications of generative AI in B2B business.",
    seoTitle: "Growth School | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Ambesh was invited by Growth School as a mentor to deliver a live guest training session on Gen AI in B2B Business in 2024.",
    photos: [],
    evidenceLinks: [],
    published: false,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "training-in-bank-of-sudan",
    legacySlug: "bank-of-sudan-ai-training",
    organisation: "Bank of Sudan",
    relationship: "partner",
    deliveryPartner: "Through Traincrest",
    period: "2025",
    location: "Gurugram, India",
    format: "Four-day programme",
    headline: "Developing AI capabilities for banking professionals",
    body: [
      "In 2025, Ambesh delivered a four-day AI training programme for five professionals from the Bank of Sudan in Gurugram, India, through Traincrest.",
      "The programme followed a broadly similar approach to his Bank of Tanzania training, focusing on AI awareness, practical tool use, productivity and exploring AI adoption in banking.",
    ],
    highlights: ["Four days", "Five participants", "Banking-sector AI education"],
    comparisonSignal: "Practical multi-day AI education for banking institutions.",
    seoTitle: "Bank of Sudan | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "In 2025, Ambesh delivered a four-day AI training programme for five professionals from the Bank of Sudan in Gurugram, India, through Traincrest.",
    photos: [],
    evidenceLinks: [],
    published: false,
    lastUpdated: "2026-12-15",
  },
];

export const engagementPath = (slug: string) => `/training/${slug}`;

export const getEngagement = (slug: string) => ENGAGEMENTS.find((e) => e.slug === slug);

export const getEngagementByLegacySlug = (slug: string) =>
  ENGAGEMENTS.find((e) => e.legacySlug === slug);

export const publishedEngagements = () => ENGAGEMENTS.filter((e) => e.published);

export const displayName = (e: Engagement) => e.shortName ?? e.organisation;
