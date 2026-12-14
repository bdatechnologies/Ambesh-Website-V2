// ─── Testimonials ─────────────────────────────────────────────────────────────
// Single source of truth for the homepage testimonial grid and the /wall-of-love
// page. To add a testimonial, append an object to the TESTIMONIALS array below.
//
//   quote      Required. The testimonial text.
//   name       Required. Person's name, or their job title if they are anonymous.
//   role       Job title.
//   company    Company or organisation, e.g. "Landmark Group".
//   source     Where it came from: "google" | "linkedin" | "facebook" | "x" |
//              "instagram" | "youtube" | "website" | "email". Shows its logo.
//   sourceUrl  Link to the original review (makes the logo clickable).
//   logo       Path of a company logo (optional, e.g. "/logos/landmark-group.png").
//   location   e.g. "Dubai, UAE".
//   avatar     Path or URL of a photo. Falls back to initials.
//   highlight  Short headline result, e.g. "60% less manual reporting".
//   rating     1–5. Defaults to 5.
//   linkedin   Link to the person's profile or the original post.
//   featured   Set to false to keep it off the homepage but on the Wall of Love.

export type TestimonialSource =
  | "google"
  | "linkedin"
  | "facebook"
  | "x"
  | "instagram"
  | "youtube"
  | "website"
  | "email";

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role?: string;
  company?: string;
  /** Not shown on the cards at the moment. */
  category?: string;
  /** Where the review came from. Shows that platform's round logo on the card. */
  source?: TestimonialSource;
  /** Link to the original review or post. Makes the logo clickable. */
  sourceUrl?: string;
  logo?: string;
  location?: string;
  avatar?: string;
  highlight?: string;
  rating?: number;
  linkedin?: string;
  featured?: boolean;
  /** Small label above the stars, e.g. "On my book, Accelerate with AI". */
  context?: string;
  /** Optional link shown at the bottom of the card. */
  cta?: { label: string; href: string };
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "atul-gupta",
    category: "Corporate training",
    quote:
      "Ambesh has a rare ability to make AI simple, practical and relevant for business teams. Our leaders left the session with clear ideas and the confidence to apply AI at work.",
    name: "Atul Gupta",
    role: "Chief Human Resources Officer",
    company: "TATA Digital",
  },
  {
    id: "william-koehler",
    category: "Author endorsement",
    quote:
      "Tiwari displays a remarkable grasp both of the potential of artificial intelligence and of the challenges facing business leaders.",
    name: "William Koehler, Ph.D.",
    role: "Dean, Sloane School of Business & Communication",
    company: "Regis College",
    avatar: "/endorsements/william-koehler.jpg",
  },
  {
    id: "ravi-puri",
    category: "International engagement",
    quote:
      "The AI workshop for our team in Dubai was insightful, hands-on and highly relevant to our business. It sparked real conversations and practical action.",
    name: "Ravi Puri",
    role: "Head of Learning & Development",
    company: "Landmark Group",
    logo: "/logos/landmark-group.png",
  },
  {
    id: "james-kiptoo",
    category: "Government training",
    quote:
      "A practical and engaging session on AI for our HR team. Ambesh simplified complex ideas and showed us how to apply AI in our everyday work.",
    name: "Dr. James M. Kiptoo",
    role: "Director, Human Resources",
    company: "Bank of Tanzania",
  },
  {
    id: "manjula-chawla",
    category: "Professional education",
    quote:
      "A well-structured and extremely practical session on AI for our members. The examples, demos and use cases were very relevant for professionals.",
    name: "CS Manjula Chawla",
    role: "Former President",
    company: "The Institute of Company Secretaries of India",
  },
  {
    id: "chirag-jain",
    category: "Business systems",
    quote:
      "BDA helped us bring structure, automation and better visibility across our operations. It has made our business more organised and far easier to grow.",
    name: "Chirag Jain",
    role: "Director",
    company: "Arihant Trading Company",
  },
  {
    id: "shankar-k",
    category: "AI consulting",
    quote:
      "Ambesh and his team helped us identify where AI can create real value in our business and supported us in implementing it.",
    name: "Shankar K.",
    role: "Founder & CEO",
    company: "Finanza Personal",
  },
  {
    id: "sunil-shukla",
    category: "Entrepreneurship",
    quote:
      "A power-packed session for our start-up community. Ambesh brings the right mix of business, technology and real-world experience with AI.",
    name: "Dr. Sunil Shukla",
    role: "Director",
    company: "Entrepreneurship Development Institute of India (EDII)",
  },
  {
    id: "vineet-sahula",
    category: "Technology & innovation",
    quote:
      "One of the most insightful sessions I've attended on practical AI. It gave our team a clear roadmap to adopt AI in our products and internal operations.",
    name: "Prof. Vineet Sahula",
    role: "General Chair",
    company: "IEEE",
  },
  {
    id: "sayana-agarwal",
    category: "AI education",
    quote:
      "Ambesh makes AI real and accessible. The session was full of useful frameworks, live demos and practical ideas that our teams could apply immediately.",
    name: "Sayana Agarwal",
    role: "Head – Learning & Development",
    company: "IFERP",
  },
  {
    id: "pankaj-bhatia",
    category: "Digital transformation",
    quote:
      "A highly engaging and practical session that connected AI capabilities with real business outcomes. Our leadership team found it extremely valuable.",
    name: "Pankaj Bhatia",
    role: "Chief Digital Officer",
    company: "HCLTech",
  },
  {
    id: "ritu-mehra",
    category: "People & leadership",
    quote:
      "Ambesh has a unique ability to bring clarity, perspective and actionable ideas on AI for leaders. It was a thoughtful and high-impact session.",
    name: "Ritu Mehra",
    role: "Head – People & Culture",
    company: "WNS",
  },
  // Older, anonymous testimonials: kept on the Wall of Love only.
  {
    id: "coo-financial-services",
    featured: false,
    quote:
      "Ambesh didn't just teach AI — he rewired how our team thinks about work. Three months later, we've cut manual reporting time by 60% and our managers actually own their numbers.",
    name: "Chief Operating Officer",
    company: "Mid-size Financial Services Firm",
    highlight: "60% less manual reporting",
  },
  {
    id: "founder-ecommerce-uae",
    featured: false,
    quote:
      "We've had plenty of consultants come in with slides. Ambesh came in with a system. The SOPs, the accountability structure, the AI workflows — it all clicked together in weeks, not quarters.",
    name: "Founder & CEO",
    company: "E-commerce Brand",
    location: "UAE",
    highlight: "Systems in weeks, not quarters",
  },
  {
    id: "head-ld-retail-india",
    featured: false,
    quote:
      "The session rating doesn't lie — 9.6 out of 10 from a room of sceptical senior managers. He made AI feel practical, not threatening. People left wanting to try things the very next day.",
    name: "Head of Learning & Development",
    company: "Large Retail Group",
    location: "India",
    highlight: "9.6 / 10 session rating",
  },
];

// ─── Spotlight testimonial ────────────────────────────────────────────────────
// Shown beside the "A little about me" text on the homepage. It is not part of
// the list above.
export const SPOTLIGHT_TESTIMONIAL: Testimonial = {
  id: "spotlight-william-koehler",
  context: "On my book, Accelerate with AI",
  // Separate excerpts with a blank line; each one is shown in its own quotes.
  quote:
    "Tiwari displays a remarkable grasp both of the potential of artificial intelligence and of the challenges facing business leaders...\n\nI heartily recommend Accelerate with AI to current and future executives...",
  name: "William Koehler, Ph.D.",
  role: "Dean, Sloane School of Business & Communication",
  company: "Regis College, Massachusetts, USA",
  avatar: "/endorsements/william-koehler.jpg",
  rating: 5,
  cta: { label: "Read Full Endorsement", href: "/book" },
};
