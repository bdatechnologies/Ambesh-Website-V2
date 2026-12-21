// "My story" on the About page, laid out as chapters with a photo beside each.
// To show a real photo, set `image` to a file in /public (for example "/story/childhood.jpg").
// Until then a soft placeholder block is shown in its place.

export interface StoryPhoto {
  image?: string;
  alt: string;
  title: string; // placeholder heading
  hint: string; // placeholder hint
  tone: "sand" | "sage" | "slate" | "sky";
}

export interface StoryChapter {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  photo: StoryPhoto;
  /** Put the photo on the right instead of the left. */
  photoRight?: boolean;
}

export const STORY_HEADING = "Small town. Big dreams.\n*A curiosity that never faded.*";

export const CHAPTER_CURIOUS_KID: StoryChapter = {
  eyebrow: "Chapter 01",
  title: "The curious kid.",
  paragraphs: [
    "I grew up in a middle-class family in a small town. Academics weren't my strongest suit, but broken toys and old gadgets fascinated me.",
    "My parents saw an engineer in me. I saw endless possibilities in the things I could take apart and build again.",
  ],
  photo: {
    image: "/story/ambesh-kumar-tiwari-childhood-school-cadets.jpg",
    alt: "Ambesh with classmates in school uniform, performing at a school function",
    title: "Your childhood photograph",
    hint: "Original family or school photograph",
    tone: "sand",
  },
};

export const CHAPTER_EARLY_YEARS: StoryChapter = {
  eyebrow: "The early years",
  title: "A dream in uniform.",
  paragraphs: [
    "Engineering, management studies and a corporate career followed. But through it all, my dream of joining the Indian Army remained alive.",
    "In 2017, I left my corporate job to pursue that dream. Life had different plans, but the discipline and sense of purpose stayed with me.",
  ],
  photo: {
    image: "/story/ambesh-kumar-tiwari-defence-events.jpg",
    alt: "Collage of Ambesh at defence events: on the steps of an Indian Air Force jet, with Air Force officers, aiming a rifle, and at a defence exhibition stand",
    title: "College or early career photograph",
    hint: "Army selection memories, if available",
    tone: "sage",
  },
  photoRight: true,
};

export const CHAPTER_ENTREPRENEUR: StoryChapter = {
  eyebrow: "Chapter 02",
  title: "The accidental entrepreneur.",
  paragraphs: [
    "In 2017, seeing the world move towards digital, I started Building Digital Arena, now BDA Technologies.",
    "Digital marketing paid the bills, but building products remained my passion. Social Phone, ApnaBharat, MilkMetrics and several other experiments followed.",
  ],
  photo: {
    image: "/story/ambesh-kumar-tiwari-bda-technologies-office.jpg",
    alt: "Ambesh at his desk with a laptop in the early BDA Technologies office",
    title: "Early BDA office photograph",
    hint: "First team, workspace or product",
    tone: "slate",
  },
};

export const STORY_PULL_QUOTE = "I lost money, but I never lost my curiosity.";

export const STORY_PRODUCTS: StoryPhoto[] = [
  { image: "/story/social-phone-app-by-ambesh-kumar-tiwari.webp", alt: "Social Phone app screens: splash screen, daily schedule and profile", title: "Social Phone", hint: "Mobile app", tone: "slate" },
  { image: "/story/apnabharat-india-travel-guide-app-by-ambesh-kumar-tiwari.webp", alt: "ApnaBharat India travel guide app: welcome screen, monument search and About screen, built by BDA Technologies", title: "ApnaBharat", hint: "Your digital guide to India", tone: "slate" },
  { image: "/story/milkmetrics-dairy-management-app-by-ambesh-kumar-tiwari.webp", alt: "MilkMetrics dairy management app: login screen and dashboard showing milk collected, milk sold, farmers and revenue", title: "MilkMetrics", hint: "Dairy management app", tone: "slate" },
];

export const STORY_IRONICALLY =
  "Ironically, I was running a marketing technology company, yet the technology I needed to bring my own ideas to life was often beyond my reach.";

export const CHAPTER_AI: StoryChapter = {
  eyebrow: "Chapter 03",
  title: "AI changed what was possible.",
  paragraphs: [
    "Artificial intelligence began breaking down the barriers I had experienced throughout my entrepreneurial journey.",
    "Ideas could be tested faster. Products could be built with fewer resources. People could accomplish things that once seemed beyond their capabilities.",
    "For the kid who grew up building things out of broken toys, it felt like coming full circle.",
  ],
  photo: {
    image: "/story/ambesh-kumar-tiwari-ai-training-and-bda-technologies-team.webp",
    alt: "Ambesh Kumar Tiwari's AI training: ICSI certificate course on AI in New Delhi, Landmark Group in Dubai, Bank of Tanzania in Gurugram, the ICSI Punjab State Conference, and his team at BDA Technologies",
    title: "Your AI training photograph",
    hint: "Teaching, building or demonstrating AI",
    tone: "sky",
  },
  photoRight: true,
};

export const STORY_MISSION = {
  eyebrow: "That is where my mission comes from",
  heading: "Human potential should never be limited by access to technology.",
  body: "My mission is to empower people and businesses with AI, so they can turn their ideas and ambitions into possibilities.",
  closing: "Because I know what it feels like to have an idea and not have the means to build it.",
};
