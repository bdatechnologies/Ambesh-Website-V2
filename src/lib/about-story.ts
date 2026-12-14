// "My story" on the About page. Each block is a paragraph ("p"), a sub-heading ("h"),
// or a highlighted line ("strong"). Wrap a word in *asterisks* to italicise it.

export type StoryBlock = { type: "p" | "h" | "strong"; text: string };

export const ABOUT_STORY: StoryBlock[] = [
  { type: "p", text: "I grew up in a middle-class family in a small town." },
  {
    type: "p",
    text: "I wasn't particularly good at academics, but I was always curious about how things worked. Broken toys and old gadgets were my favourite experiments. I would take them apart, try to fix them or use a little *jugaad* to build something new.",
  },
  { type: "p", text: "My parents thought I would make a good engineer. So, naturally, I pursued engineering." },
  {
    type: "p",
    text: "During my engineering years, exposure to the internet opened up a whole new world for me. At the same time, my ambition to join the Indian Army grew stronger. I continued appearing for Technical Graduate Course (TGC) selections while pursuing my corporate career.",
  },
  {
    type: "p",
    text: "My journey took me through engineering, management and the corporate world, where hard work earned me multiple promotions in a short span of time.",
  },
  { type: "p", text: "In 2017, I left the comfort of my corporate job to pursue my dream of joining the Indian Army." },
  {
    type: "p",
    text: "Life had different plans. The dream remained unfulfilled, but the values of discipline, service and purpose stayed with me.",
  },

  { type: "h", text: "The beginning of my entrepreneurial journey" },
  {
    type: "p",
    text: "Having worked in a largely offline business environment, I could see the world moving towards digital.",
  },
  {
    type: "p",
    text: "That conviction led me to start BDA Technologies, short for Building Digital Arena, as a bootstrapped company.",
  },
  { type: "p", text: "Digital marketing became my bread and butter. But building things remained my passion." },
  {
    type: "p",
    text: "Over the years, I experimented with several products, including Social Phone, ApnaBharat, MilkMetrics and many others. Some never took off. Others failed to become sustainable businesses.",
  },
  { type: "strong", text: "I lost money, but I never lost my curiosity." },
  {
    type: "p",
    text: "Ironically, I was running a marketing technology company, yet much of the technology I needed to bring my own ideas to life was beyond my reach.",
  },
  {
    type: "p",
    text: "Building software required resources, technical expertise and investments that I couldn't always afford.",
  },
  {
    type: "p",
    text: "Entrepreneurship made me realise how many good ideas never see the light of day simply because people don't have access to the right knowledge, technology or resources.",
  },
  { type: "p", text: "Then came artificial intelligence." },

  { type: "h", text: "AI changed what was possible" },
  {
    type: "p",
    text: "Suddenly, many of the barriers I had experienced throughout my entrepreneurial journey began to come down.",
  },
  {
    type: "p",
    text: "Ideas could be tested faster. Products could be built with fewer resources. People could learn, create and accomplish things that previously seemed beyond their capabilities.",
  },
  {
    type: "p",
    text: "For someone who grew up building things out of broken toys, this felt like an entirely new world of possibilities.",
  },
  {
    type: "p",
    text: "But it also made me think about the millions of people who have ambitions, ideas and potential, yet lack the knowledge or resources to turn them into something meaningful.",
  },
  { type: "strong", text: "That is where my mission comes from." },
  {
    type: "p",
    text: "I want to empower people and businesses with AI, so that their potential is not limited by their resources, technical abilities or access to technology.",
  },
  {
    type: "p",
    text: "Through the products I build, the people I teach, the businesses I work with and the knowledge I share, I am working towards that mission.",
  },
  { type: "p", text: "Because I know what it feels like to have an idea and not have the means to build it." },
  { type: "p", text: "And I know how empowering it feels when that finally changes." },
];
