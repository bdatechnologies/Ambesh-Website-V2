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
  /** Former /training/{previousSlug} address; permanently redirected to the new page. */
  previousSlug?: string;
  organisation: string;
  /** Short label used on cards when the full name is long. */
  shortName?: string;
  relationship: Relationship;
  /** Organisation logo shown in the page header. */
  logo?: { src: string; width: number; height: number };
  /** e.g. "Through NetCom". Shown as a label, never implies employment. */
  deliveryPartner?: string;
  period: string;
  location: string;
  format: string;
  /** Short sector/type label shown above the heading, e.g. "Professional Education". */
  category: string;
  headline: string;
  /** Optional second heading line, shown in italic, e.g. "for the Age of AI." */
  headlineAccent?: string;
  body: string[];
  highlights: string[];
  comparisonSignal: string;
  /** Headline numbers shown at the top of the page. */
  stats?: { value: string; label: string }[];
  /** Story section; falls back to "About the engagement" + body. */
  storyTitle?: string;
  story?: string[];
  /** Labels for the two photo slots shown while photographs are pending. */
  photoSlots?: [string, string];
  /** A short reflection from Ambesh, shown as a pull quote. */
  reflection?: string;
  /** Further titled sections after the reflection. */
  sections?: { title: string; paragraphs: string[] }[];
  /** A titled bullet list, e.g. chapters or locations. */
  listTitle?: string;
  list?: string[];
  /** Closing line in Ambesh's voice. */
  signOff?: string;
  /** Title and one line used when another page links here ("Continue exploring"). */
  cardTitle?: string;
  teaser?: string;
  seoTitle: string;
  metaDescription: string;
  photos: EngagementPhoto[];
  evidenceLinks: { label: string; url: string }[];
  published: boolean;
  lastUpdated: string;
};

export const ENGAGEMENTS: Engagement[] = [
  {
    slug: "ai-training-in-icsi",
    previousSlug: "training-in-icsi",
    legacySlug: "icsi-ai-training",
    organisation: "Institute of Company Secretaries of India (ICSI)",
    shortName: "ICSI",
    logo: { src: "/logos/clients/icsi.png", width: 90, height: 62 },
    relationship: "personal",
    period: "2023–Present",
    location: "India",
    format: "Recurring institutional education",
    category: "Professional Education",
    headline: "Empowering the Company Secretary Community",
    headlineAccent: "for the Age of AI.",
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
    stats: [
      { value: "2023", label: "Associated Since" },
      { value: "10+", label: "AI Sessions" },
      { value: "3,000+", label: "Professionals" },
      { value: "30+", label: "Deputy Directors" },
    ],
    storyTitle: "A Continuing Journey of Learning.",
    story: [
      "My association with ICSI began in 2023, with a shared purpose of helping company secretaries explore the possibilities of artificial intelligence in their professional lives.",
      "Since then, I have had the opportunity to conduct more than ten AI training sessions, reaching over 3,000 professionals across regional chapters and the national headquarters.",
      "These engagements have ranged from professional workshops and certificate programmes to dedicated training for more than 30 Deputy Directors at ICSI headquarters.",
    ],
    photoSlots: ["Original workshop photograph", "Original leadership session photograph"],
    reflection:
      "Professionals need the confidence to apply AI to their own work, beyond simply knowing which tools exist.",
    sections: [
      {
        title: "Making AI Relevant to the Profession.",
        paragraphs: [
          "What makes teaching company secretaries particularly interesting is the nature of their work. Their responsibilities require precision, professional judgement, research and a strong understanding of governance and compliance.",
          "My approach has been to help participants explore how AI can complement these responsibilities through practical exercises, professional applications and guided learning.",
        ],
      },
      {
        title: "Beyond the Classroom.",
        paragraphs: [
          "My contribution extends beyond conducting training sessions. I develop customised curricula, prepare handbooks and share study materials to encourage continued learning.",
          "Working with the company secretary community over the years has reinforced my belief that meaningful AI adoption begins with empowering people.",
        ],
      },
    ],
    listTitle: "Across the ICSI Community",
    list: [
      "Northern India Regional Council (NIRC)",
      "Punjab Chapter",
      "Bareilly Chapter",
      "ICSI Headquarters",
    ],
    signOff: "I look forward to continuing this learning journey with the professional community.",
    teaser: "Empowering company secretaries for the age of AI.",
    seoTitle: "ICSI | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Since 2023, Ambesh Kumar Tiwari has conducted more than ten AI sessions for the Institute of Company Secretaries of India (ICSI), reaching a reported 3,000+ professionals.",
    photos: [
      {
        src: "/training/ai-training-icsi-nirc-group-new-delhi.webp",
        alt: "Ambesh Kumar Tiwari with company secretaries after the ICSI-NIRC certificate course on AI in New Delhi",
        caption: "ICSI Certificate Course on AI for Company Secretaries, ICSI-NIRC, New Delhi.",
        width: 1600,
        height: 700,
      },
      {
        src: "/training/ambesh-kumar-tiwari-icsi-certificate-course-ai-company-secretaries.webp",
        alt: "Ambesh Kumar Tiwari presenting AI-Assisted Secretarial Practice at the ICSI-NIRC certificate course on AI",
        caption: "Session on AI-Assisted Secretarial Practice, ICSI-NIRC, New Delhi.",
        width: 1200,
        height: 900,
      },
      {
        src: "/training/ambesh-kumar-tiwari-guest-speaker-icsi-punjab-state-conference.webp",
        alt: "Ambesh Kumar Tiwari honoured as guest speaker at the ICSI Punjab State Conference 2026",
        caption: "Guest speaker, ICSI Punjab State Conference 2026.",
        width: 1200,
        height: 900,
      },
      {
        src: "/training/ambesh-kumar-tiwari-icsi-bareilly-chapter-teachers-conference.webp",
        alt: "Ambesh Kumar Tiwari felicitated at the ICSI Bareilly Chapter Teachers' Conference on artificial intelligence",
        caption: "Teachers' Conference, ICSI Bareilly Chapter.",
        width: 1200,
        height: 900,
      },
    ],
    evidenceLinks: [],
    published: true,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "ai-training-in-landmark-group",
    previousSlug: "training-in-landmark-group",
    legacySlug: "landmark-group-ai-training",
    organisation: "Landmark Group",
    logo: { src: "/logos/landmark-group.png", width: 253, height: 78 },
    relationship: "partner",
    deliveryPartner: "Through NetCom",
    period: "October 2025",
    location: "Dubai, UAE",
    format: "Eight-hour, in-person workshop",
    category: "Corporate Training",
    headline: "Empowering Non-Technical Teams",
    headlineAccent: "to Build with AI.",
    body: [
      "Ambesh delivered an eight-hour, in-person workshop at Landmark Group's Dubai office through NetCom. More than 50 professionals from marketing, product, media, communications and finance participated. The objective was to improve productivity by enabling non-technical teams to use AI and automate tasks.",
      "The workshop primarily focused on n8n. Participants formed eight teams, each using a business use case of its own to build a working automation during the session.",
    ],
    highlights: ["50+ participants", "8 hours", "Five functions", "Eight team-built automations"],
    comparisonSignal: "Hands-on n8n training for cross-functional non-technical teams.",
    stats: [
      { value: "50+", label: "Participants" },
      { value: "8", label: "Hours" },
      { value: "5", label: "Functions" },
      { value: "8", label: "Team-built automations" },
    ],
    cardTitle: "Landmark Group, Dubai",
    teaser: "Empowering non-technical teams through AI and automation.",
    storyTitle: "A Day of Building.",
    story: [
      "In October 2025, I delivered an eight-hour, in-person AI workshop at Landmark Group's office in Dubai, through NetCom.",
      "More than 50 professionals from marketing, product, media, communications and finance took part. The objective was to improve productivity by enabling non-technical teams to use AI and automate their own tasks.",
    ],
    photoSlots: ["Original workshop photograph", "Original team automation photograph"],
    reflection: "The fastest way to build confidence with AI is to build something real with it.",
    sections: [
      {
        title: "Learning by Building.",
        paragraphs: [
          "The workshop focused primarily on n8n. Participants formed eight teams, and each team chose a business use case of its own.",
          "Each team then built a working automation during the session, applying what they had learned to their own work.",
        ],
      },
    ],
    listTitle: "Functions in the Room",
    list: ["Marketing", "Product", "Media", "Communications", "Finance"],
    signOff: "I hope this is only the beginning of what these teams build with AI.",
    seoTitle: "Landmark Group | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Ambesh delivered an eight-hour, in-person workshop at Landmark Group's Dubai office through NetCom.",
    photos: [
      {
        src: "/training/ai-training-landmark-group-dubai.webp",
        alt: "Workshop participants with Ambesh Kumar Tiwari at Landmark Group's office in Dubai",
        caption: "Landmark Group workshop, Dubai, October 2025.",
        width: 900,
        height: 675,
      },
    ],
    evidenceLinks: [],
    published: true,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "ai-training-in-bank-of-tanzania",
    previousSlug: "training-in-bank-of-tanzania",
    legacySlug: "bank-of-tanzania-ai-training",
    organisation: "Bank of Tanzania",
    logo: { src: "/logos/clients/bank-of-tanzania.webp", width: 226, height: 221 },
    relationship: "partner",
    deliveryPartner: "Through Traincrest",
    period: "2024, 2025 and 2026",
    location: "Gurugram, India",
    format: "Recurring five-day programme",
    category: "Banking",
    headline: "Building AI Capabilities",
    headlineAccent: "in Central Banking.",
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
    stats: [
      { value: "3", label: "Calendar years" },
      { value: "5", label: "Days per programme" },
      { value: "5–6", label: "Participants per batch" },
    ],
    storyTitle: "A Recurring Programme.",
    story: [
      "Since 2024, I have delivered recurring five-day AI training programmes for professionals from the Bank of Tanzania, through Traincrest, in Gurugram, India.",
      "Small batches of five to six participants have included IT, support and finance professionals.",
    ],
    photoSlots: ["Original programme photograph", "Original group session photograph"],
    reflection:
      "Small groups and focused days make it possible to move from curiosity to real capability.",
    sections: [
      {
        title: "From Awareness to Application.",
        paragraphs: [
          "The programmes focus on AI awareness, hands-on tool use and productivity.",
          "Participants also work on identifying opportunities for AI implementation within their organisation.",
        ],
      },
    ],
    listTitle: "Programme Focus",
    list: ["AI awareness", "Hands-on tool use", "Productivity", "Identifying AI opportunities"],
    signOff: "I value the trust that has brought this programme back in 2024, 2025 and 2026.",
    cardTitle: "Bank of Tanzania",
    teaser: "Building AI capabilities in central banking.",
    seoTitle: "Bank of Tanzania | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Ambesh delivered recurring five-day AI training programmes for Bank of Tanzania professionals through Traincrest.",
    photos: [],
    evidenceLinks: [],
    published: true,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "ai-training-in-ministry-of-finance-tanzania",
    previousSlug: "training-in-ministry-of-finance-tanzania",
    legacySlug: "ministry-of-finance-tanzania-ai-training",
    organisation: "Ministry of Finance, Tanzania",
    shortName: "Ministry of Finance",
    logo: { src: "/logos/tanzania-mof.png", width: 300, height: 297 },
    relationship: "partner",
    deliveryPartner: "Through Traincrest",
    period: "2024",
    location: "Gurugram, India",
    format: "Seven-day programme",
    category: "Government",
    headline: "Preparing Government Professionals",
    headlineAccent: "for AI Adoption.",
    body: [
      "Ambesh delivered a seven-day AI programme for five professionals from Tanzania's Ministry of Finance, through Traincrest. The audience included IT support and data analytics professionals.",
      "The programme focused on AI awareness, adoption and productivity, with practical learning tailored to professional responsibilities.",
    ],
    highlights: ["Seven days", "Five participants", "IT support and data analytics"],
    comparisonSignal: "Intensive AI education for public-sector professionals.",
    stats: [
      { value: "7", label: "Days" },
      { value: "5", label: "Participants" },
    ],
    storyTitle: "Seven Days of Focused Learning.",
    story: [
      "In 2024, I delivered a seven-day AI programme for five professionals from Tanzania's Ministry of Finance, through Traincrest, in Gurugram, India.",
      "The group included IT support and data analytics professionals.",
    ],
    photoSlots: ["Original programme photograph", "Original group session photograph"],
    reflection: "Public-sector AI adoption begins with professionals who feel confident using it.",
    sections: [
      {
        title: "Learning Shaped Around Their Work.",
        paragraphs: [
          "The programme focused on AI awareness, adoption and productivity.",
          "Practical learning was tailored to the participants' professional responsibilities.",
        ],
      },
    ],
    listTitle: "Programme Focus",
    list: ["AI awareness", "AI adoption", "Productivity", "Role-based practical learning"],
    signOff: "It was a privilege to support public-sector professionals on their AI journey.",
    cardTitle: "Ministry of Finance, Tanzania",
    teaser: "Preparing government professionals for AI adoption.",
    seoTitle: "Ministry of Finance, Tanzania | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Ambesh delivered a seven-day AI programme for five professionals from Tanzania's Ministry of Finance, through Traincrest.",
    photos: [
      {
        src: "/training/ai-training-ministry-of-finance-tanzania.webp",
        alt: "Professionals from Tanzania's Ministry of Finance with Ambesh Kumar Tiwari during their AI programme in Gurugram",
        caption: "Ministry of Finance, Tanzania programme, Gurugram, 2024.",
        width: 900,
        height: 675,
      },
    ],
    evidenceLinks: [],
    published: true,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "ai-training-in-tata-digital",
    previousSlug: "training-in-tata-digital",
    legacySlug: "tata-digital-ai-curriculum",
    organisation: "Tata Digital",
    logo: { src: "/logos/clients/tata-digital.png", width: 112, height: 71 },
    relationship: "team",
    period: "Date to be confirmed",
    location: "Online",
    format: "Curriculum, assignments and learner support",
    category: "Curriculum Development",
    headline: "Developing Practical AI",
    headlineAccent: "Learning Experiences.",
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
    stats: [{ value: "100+", label: "Learners supported" }],
    storyTitle: "A Team Effort.",
    story: [
      "My team and I worked directly with Tata Digital to support an online AI learning programme associated with Tata Neu.",
      "The engagement supported a reported 100+ mid-level professionals.",
    ],
    photoSlots: ["Original programme photograph", "Original learning materials photograph"],
    reflection:
      "Good learning design gives people a reason to practise, not just something to watch.",
    sections: [
      {
        title: "Designing for Applied Learning.",
        paragraphs: [
          "We prepared training modules and assignments across the modules, and contributed to the capstone project.",
          "Alongside the curriculum, the team provided ongoing learning support, mainly on weekends.",
        ],
      },
    ],
    listTitle: "Our Contribution",
    list: ["Training modules", "Assignments", "Capstone project", "Weekend learner support"],
    signOff: "Contributing to this programme strengthened our approach to curriculum design.",
    cardTitle: "Tata Digital",
    teaser: "Curriculum, assignments and learner support for an online AI programme.",
    seoTitle: "Tata Digital | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Ambesh and his team worked directly with Tata Digital to support an online AI learning programme associated with Tata Neu.",
    photos: [],
    evidenceLinks: [],
    published: true,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "ai-training-in-ieee",
    previousSlug: "training-in-ieee",
    legacySlug: "ieee-vizag-ai-session",
    organisation: "IEEE, Visakhapatnam",
    logo: { src: "/logos/clients/ieee.webp", width: 480, height: 141 },
    shortName: "IEEE",
    relationship: "guest",
    period: "2023",
    location: "Online",
    format: "Invited speaker and trainer",
    category: "Engineering & Research",
    headline: "Exploring AI Applications",
    headlineAccent: "for Engineers.",
    body: [
      "Ambesh was invited by IEEE, Visakhapatnam, to deliver an online session on how engineers can use AI in 2023. The audience primarily included IIT Delhi researchers and students, according to Ambesh.",
      "The session focused on AI applications for engineers. It was a single invited engagement.",
    ],
    highlights: [
      "Invited speaker and trainer",
      "Engineering and research audience",
      "One online session",
    ],
    comparisonSignal: "AI education for engineers and researchers.",
    stats: [{ value: "1", label: "Online session" }],
    storyTitle: "An Invited Session.",
    story: [
      "In 2023, I was invited by IEEE, Visakhapatnam, to deliver an online session on how engineers can use AI.",
      "The audience primarily included IIT Delhi researchers and students.",
    ],
    photoSlots: ["Original session photograph", "Original session screenshot"],
    reflection:
      "Engineers see AI's potential fastest when it connects to problems they already work on.",
    sections: [
      {
        title: "AI for Engineering Work.",
        paragraphs: [
          "The session focused on practical applications of AI for engineers.",
          "This was a single invited session.",
        ],
      },
    ],
    signOff:
      "I appreciated the opportunity to share these ideas with the engineering and research community.",
    cardTitle: "IEEE, Visakhapatnam",
    teaser: "Exploring AI applications for engineers.",
    seoTitle: "IEEE | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Ambesh was invited by IEEE, Visakhapatnam, to deliver an online session on how engineers can use AI in 2023.",
    photos: [],
    evidenceLinks: [],
    published: true,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "ai-training-in-iferp",
    previousSlug: "training-in-iferp",
    legacySlug: "iferp-ai-training",
    organisation: "IFERP (Institute For Engineering Research and Publication)",
    logo: { src: "/logos/clients/iferp.webp", width: 480, height: 168 },
    shortName: "IFERP",
    relationship: "guest",
    period: "2023–2024",
    location: "Online",
    format: "Invited speaker and trainer",
    category: "Research Community",
    headline: "Making AI Accessible",
    headlineAccent: "to the Research Community.",
    body: [
      "Ambesh delivered AI-focused online sessions for members of IFERP (Institute For Engineering Research and Publication) during 2023 and 2024 as an invited speaker and trainer.",
      "He reports two to three engagements and attendance of more than 1,000 participants. The sessions focused on artificial intelligence.",
    ],
    highlights: ["2–3 engagements", "1,000+ reported participants", "Two calendar years"],
    comparisonSignal: "Large-scale online AI education for professional and research communities.",
    stats: [
      { value: "2–3", label: "Engagements" },
      { value: "1,000+", label: "Participants" },
      { value: "2", label: "Calendar years" },
    ],
    storyTitle: "Sessions Across Two Years.",
    story: [
      "During 2023 and 2024, I delivered AI-focused online sessions for members of IFERP (Institute For Engineering Research and Publication) as an invited speaker and trainer.",
      "Across two to three engagements, the sessions reached a reported 1,000+ participants.",
    ],
    photoSlots: ["Original session photograph", "Original session screenshot"],
    reflection: "Access to knowledge is where every AI journey begins.",
    sections: [
      {
        title: "Opening the Door to AI.",
        paragraphs: [
          "The sessions focused on artificial intelligence for members of the research community.",
        ],
      },
    ],
    signOff: "I am grateful to the research community for the opportunity to share these sessions.",
    cardTitle: "IFERP",
    teaser: "Making AI accessible to the research community.",
    seoTitle: "IFERP | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Ambesh delivered AI-focused online sessions for members of IFERP (Institute For Engineering Research and Publication) during 2023 and 2024 as an invited speaker and trainer.",
    photos: [],
    evidenceLinks: [],
    published: true,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "ai-training-in-growth-school",
    previousSlug: "training-in-growth-school",
    legacySlug: "growth-school-gen-ai-b2b",
    organisation: "Growth School",
    logo: { src: "/logos/clients/growth-school.webp", width: 480, height: 205 },
    relationship: "guest",
    period: "2024",
    location: "Online",
    format: "Live guest session",
    category: "Guest Session",
    headline: "Exploring Generative AI",
    headlineAccent: "for B2B Businesses.",
    body: [
      "Ambesh was invited by Growth School as a mentor to deliver a live guest training session on Gen AI in B2B Business in 2024. The session reached a reported 200+ participants from the Growth School community.",
      "The session focused on applications of artificial intelligence in B2B business. This was one guest session, not an ongoing mentorship programme.",
    ],
    highlights: ["200+ reported participants", "One live guest session", "Direct invitation"],
    comparisonSignal: "Commercial applications of generative AI in B2B business.",
    stats: [
      { value: "200+", label: "Participants" },
      { value: "1", label: "Live guest session" },
    ],
    storyTitle: "A Live Guest Session.",
    story: [
      "In 2024, Growth School invited me as a mentor to deliver a live guest training session on Gen AI in B2B Business.",
      "The session reached a reported 200+ participants from the Growth School community.",
    ],
    photoSlots: ["Original session photograph", "Original session screenshot"],
    reflection:
      "Generative AI creates the most value in business when it is applied to real commercial problems.",
    sections: [
      {
        title: "AI in B2B Business.",
        paragraphs: [
          "The session focused on applications of artificial intelligence in B2B business.",
          "It was a single guest session rather than an ongoing mentorship programme.",
        ],
      },
    ],
    signOff: "Thank you to the Growth School community for the engagement.",
    cardTitle: "Growth School",
    teaser: "Exploring generative AI for B2B businesses.",
    seoTitle: "Growth School | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "Ambesh was invited by Growth School as a mentor to deliver a live guest training session on Gen AI in B2B Business in 2024.",
    photos: [],
    evidenceLinks: [],
    published: true,
    lastUpdated: "2026-12-15",
  },
  {
    slug: "ai-training-in-bank-of-sudan",
    previousSlug: "training-in-bank-of-sudan",
    legacySlug: "bank-of-sudan-ai-training",
    organisation: "Bank of Sudan",
    logo: { src: "/logos/clients/central-bank-of-sudan.webp", width: 217, height: 154 },
    relationship: "partner",
    deliveryPartner: "Through Traincrest",
    period: "2025",
    location: "Gurugram, India",
    format: "Four-day programme",
    category: "Banking",
    headline: "Developing AI Capabilities",
    headlineAccent: "for Banking Professionals.",
    body: [
      "In 2025, Ambesh delivered a four-day AI training programme for five professionals from the Bank of Sudan in Gurugram, India, through Traincrest.",
      "The programme followed a broadly similar approach to his Bank of Tanzania training, focusing on AI awareness, practical tool use, productivity and exploring AI adoption in banking.",
    ],
    highlights: ["Four days", "Five participants", "Banking-sector AI education"],
    comparisonSignal: "Practical multi-day AI education for banking institutions.",
    stats: [
      { value: "4", label: "Days" },
      { value: "5", label: "Participants" },
    ],
    storyTitle: "Four Days in Gurugram.",
    story: [
      "In 2025, I delivered a four-day AI training programme for five professionals from the Bank of Sudan in Gurugram, India, through Traincrest.",
    ],
    photoSlots: ["Original programme photograph", "Original group session photograph"],
    reflection:
      "Banking professionals need AI education that respects the precision their work demands.",
    sections: [
      {
        title: "A Proven Approach.",
        paragraphs: [
          "The programme followed a broadly similar approach to my Bank of Tanzania training.",
          "It focused on AI awareness, practical tool use, productivity and exploring AI adoption in banking.",
        ],
      },
    ],
    listTitle: "Programme Focus",
    list: ["AI awareness", "Practical tool use", "Productivity", "AI adoption in banking"],
    signOff: "It was a pleasure to work with professionals from the Bank of Sudan.",
    cardTitle: "Bank of Sudan",
    teaser: "Developing AI capabilities for banking professionals.",
    seoTitle: "Bank of Sudan | AI Education Engagement | Ambesh Kumar Tiwari",
    metaDescription:
      "In 2025, Ambesh delivered a four-day AI training programme for five professionals from the Bank of Sudan in Gurugram, India, through Traincrest.",
    photos: [],
    evidenceLinks: [],
    published: true,
    lastUpdated: "2026-12-15",
  },
];

export const engagementPath = (slug: string) => `/training/${slug}`;

export const getEngagement = (slug: string) => ENGAGEMENTS.find((e) => e.slug === slug);

export const getEngagementByLegacySlug = (slug: string) =>
  ENGAGEMENTS.find((e) => e.legacySlug === slug);

export const getEngagementByPreviousSlug = (slug: string) =>
  ENGAGEMENTS.find((e) => e.previousSlug === slug);

export const publishedEngagements = () => ENGAGEMENTS.filter((e) => e.published);

export const displayName = (e: Engagement) => e.shortName ?? e.organisation;
