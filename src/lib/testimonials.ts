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
//   featured   Not used by the homepage any more: it shows the reviews in HOMEPAGE_PICKS.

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
  /** One sentence from the quote, word for word, shown on the homepage cards. */
  excerpt?: string;
  /** What they worked with Ambesh on, e.g. "AI Training". Shown as a tag on homepage cards. */
  service?: string;
}

// ─── Google rating ────────────────────────────────────────────────────────────
// Shown above the homepage reviews. Update these when the Google profile changes.
export const GOOGLE_PROFILE = {
  rating: 4.9,
  count: 68,
  url: "https://www.google.com/maps/place/data=!4m2!3m1!1s0x390cef8355f82d91:0x9de826a92cd9bf91",
  /** How many Google reviews gave each star rating. */
  breakdown: { 5: 62, 4: 5, 3: 1, 2: 0, 1: 0 } as Record<1 | 2 | 3 | 4 | 5, number>,
};

export const TESTIMONIALS: Testimonial[] = [
  ...googleReviews(),
  ...siteReviews(),
];

// ─── Homepage picks ───────────────────────────────────────────────────────────
// Which reviews appear on the homepage, with the sentence shown on each card.
// Every excerpt is copied word for word from that person's review.
const HOMEPAGE_PICKS: Record<string, { excerpt?: string; service: string }> = {
  "google-jagrat-mehta": { service: "ChatGPT Training" },
  "site-review-612": {
    excerpt: "Typically, working with consultants is a mundane experience, but Ambesh Tiwari proved to be an exception.",
    service: "AI Consulting",
  },
  "google-neha-verma": { service: "AI Session" },
  "site-review-1732": {
    excerpt: "Ambesh's blend of knowledge and humor made the whole learning process both insightful and entertaining.",
    service: "AI Consultation",
  },
  "google-vikas-setia": { service: "ChatGPT & AI Tools" },
  "site-review-1840": {
    excerpt: "The insights and practical examples provided during the training were invaluable.",
    service: "AI Training",
  },
  "google-amita-saxena": { service: "AI Session" },
  "site-review-1844": {
    excerpt: "Embarking upon this journey with Ambesh Tiwari was a great decision.",
    service: "AI Training",
  },
  "google-amit": {
    excerpt: "Ambesh's effectiveness as an instructor exceeded my expectations.",
    service: "AI Webinar",
  },
  "site-review-1534": {
    excerpt: "I had the opportunity to experience his 1-1 mentorship program, and it was truly incredible.",
    service: "1-1 Mentorship",
  },
  "google-sampada-janweja": { service: "AI Session" },
  "site-review-1843": {
    excerpt: "His knack for simplifying complex concepts and delivering practical solutions makes him a top choice…",
    service: "CustomGPTs",
  },
  "google-deepali-gupta": {
    excerpt: "They were not only knowledgeable but also delightful to work with.",
    service: "AI Training",
  },
  "site-review-1336": {
    excerpt: "His 4-step EASE Method was impressive and proved to be effective.",
    service: "Business Consulting",
  },
  "google-puja-rathi": { service: "ChatGPT Guidance" },
  "site-review-1834": {
    excerpt: "The customGPTs service I used was top-notch.",
    service: "CustomGPTs",
  },
  "google-fcs-manish": { service: "AI Session" },
  "site-review-29": {
    excerpt: "Not only did he help me understand the intricacies of AI tools, but he also empowered me with hands-on training that was tailored to my business needs.",
    service: "AI Training",
  },
  "google-pradeep": { service: "Mentorship" },
  "site-review-784": {
    excerpt: "Not just a consultant but an empowering mentor, guiding through the complex digital landscape.",
    service: "AI Mentorship",
  },
};

/** The reviews shown on the homepage, in the order above. */
export const HOMEPAGE_REVIEWS: Testimonial[] = Object.entries(HOMEPAGE_PICKS).flatMap(([id, pick]) => {
  const t = TESTIMONIALS.find((x) => x.id === id);
  return t ? [{ ...t, ...pick, excerpt: pick.excerpt ?? t.quote }] : [];
});

// ─── Reviews from Google ──────────────────────────────────────────────────────
// AI-related reviews from the Google Business Profile that are not already in
// the website list below. Reviews that only gave stars, reviews identical to a
// website review, and reviews about other services are left out.
function googleReviews(): Testimonial[] {
  const reviews: { id: string; name: string; rating?: number; quote: string }[] = [
    { id: "jagrat-mehta", name: "Jagrat Mehta", quote: "Thanks, You explained each and every feature of ChatGPT in a very practical manner, so that we can use it efficiently in our work." },
    { id: "amita-saxena", name: "Amita Saxena", quote: "Now I know more tecnical points and ways to use AI" },
    { id: "neha-verma", name: "Neha Verma", quote: "Good knowledge of AI & made is easy to understand for us" },
    { id: "fcs-manish", name: "FCS Manish", quote: "Attended your session on AI, it was wonderful" },
    { id: "sampada-janweja", name: "Sampada Janweja", quote: "Amazing session. Learned a lot of things" },
    { id: "vikas-setia", name: "Vikas Setia", quote: "It was a very insightful session on chatGPT and AI tools. Truly recommended for anyone looking for insights on scope of AI and real time practical applications." },
    { id: "puja-rathi", name: "Puja Rathi", quote: "Perfect guidance on chat gpt" },
    { id: "pradeep", name: "Pradeep", quote: "Excellent mentorship" },
    { id: "amit", name: "Amit", quote: "At the intersection of AI and growth consulting, Ambesh Tiwari's training programs truly stand out. While I found the AI training to be neutral in terms of usefulness, Ambesh's effectiveness as an instructor exceeded my expectations. With his expertise and unique blend of engineering and marketing skills, he delivered the best webinar experience. His hands-on approach and strategic insights were invaluable for navigating the digital landscape. Overall, I highly recommend Ambesh Tiwari for businesses looking to harness the power of AI." },
    { id: "deepali-gupta", name: "Deepali Gupta", quote: "If there's one thing I can say about my experience with Ambesh Tiwari and StartupAccel, it's that I am extremely happy with the AI training I received. The instructor's effectiveness was top-notch, scoring a solid 9 out of 10. They were not only knowledgeable but also delightful to work with. Their expertise in AI and ChatGPT applications truly shone through, and I couldn't be more satisfied with the results. I highly recommend Ambesh Tiwari and StartupAccel for anyone looking to enhance their business with AI tools." },
    { id: "avinash-kumar-das", name: "Avinash Kumar Das", quote: "The world of Ambesh Tiwari and StartupAccel is simply outstanding! With a rating of 5, I found the AI training to be amazing, and the instructor's effectiveness was top-notch with a score of 9. The instructor's ability to explain concepts was crystal clear, making the training sessions highly effective. The AI training provided by Ambesh Tiwari was incredibly useful, and the concepts and insights gained during the training sessions were invaluable. The training program was tailored to my specific business needs, ensuring maximum relevance and applicability. Overall, I highly recommend Ambesh Tiwari and StartupAccel for anyone seeking expert guidance in leveraging AI tools for business growth." },
    { id: "pankaj-joshi", name: "Pankaj Joshi", quote: "There's an undeniable irony in the effectiveness of Ambesh Tiwari's AI training. With a rating of 5 out of 5, you can't help but be amused by how amazing and effective it truly was. The instructor's effectiveness, rated at a perfect 10, was just as awesome as expected. The AI training surpassed all expectations, the instructor was knowledgeable, engaging, and supportive, and the practical skills I acquired will undoubtedly enhance productivity. In conclusion, it's ironic how Ambesh Tiwari's AI training turned out to be such an incredible experience, exceeding all expectations and leaving me with a great sense of learning and accomplishment." },
    { id: "mayen-daniel-mangok-google", name: "Mayen Daniel Mangok", quote: "I was amazing learning AI" },
  ];
  return reviews.map((r) => ({
    id: `google-${r.id}`,
    quote: r.quote,
    name: r.name,
    rating: r.rating ?? 5,
    source: "google" as const,
    sourceUrl: GOOGLE_PROFILE.url,
  }));
}

// ─── Reviews from ambesh.in/reviews ──────────────────────────────────────────
// Imported from the review widget on https://www.ambesh.in/reviews (newest first).
// Five-star reviews also rotate on the homepage. `n` is the review's number on that widget.
function siteReviews(): Testimonial[] {
  const reviews: { n: number; name: string; rating?: number; quote: string }[] = [
    { n: 2008, name: "Shruti", quote: "Bolstered by its excellent expertise in AI and automation, Ambesh Tiwari's AI training services are top-notch. My overall experience with Ambesh Tiwari was amazing. The depth of knowledge and practical insights provided during the training exceeded my expectations. I highly recommend Ambesh Tiwari for anyone looking to enhance their skills in AI and automation." },
    { n: 2007, name: "Shankar Singh", quote: "Within the first interaction with Ambesh Tiwari, his exceptional expertise in AI and automation shines through, making the experience nothing short of amazing. I rate his proficiency as excellent. I used his AI training services, and an overall rating of 5 reflects the high level of satisfaction." },
    { n: 2005, name: "Nishant Rastogi", quote: "Hold on to your hats, because Ambesh Tiwari is a game-changer in the realm of AI and Automation! His expertise is nothing short of excellent. I recently utilized his CustomGPTs service, and I must say, I am thoroughly impressed. My overall experience with Ambesh Tiwari left me feeling happy and confident in his abilities. If you're looking to navigate the world of AI and Automation, Ambesh Tiwari is your go-to guy!" },
    { n: 2004, name: "Kavita Shukla", quote: "Just imagine being guided by a master in AI and automation like Ambesh Tiwari! His excellence in these fields is truly outstanding. I recently embarked on his AI training journey and was amazed by the depth of knowledge he imparts. Though my overall experience was neutral, the sheer brilliance of his expertise shines through. With Ambesh Tiwari, you're not just learning, you're stepping into a realm of innovation and growth. A true visionary in the making!" },
    { n: 1894, name: "Gulshan Kumar", quote: "Hold up! Ambesh Tiwari's expertise in AI and automation is excellent! I recently used his mentorship services, and my overall experience was amazing. Ambesh's deep knowledge and practical approach make him a standout professional in the field. I highly recommend his training programs and services for anyone looking to upskill in AI and automation." },
    { n: 1891, name: "Sahil", quote: "Captured by the outstanding expertise of Ambesh Tiwari in AI and automation, my experience with his services was nothing short of amazing. I have utilized his CustomGPTs, AI Consultation, Training, and Mentorship services, all of which were delivered with excellence. Ambesh's deep understanding and practical approach in these areas truly set him apart. I highly recommend his services to anyone looking to delve into the realm of AI and automation with a knowledgeable guide." },
    { n: 1861, name: "Piyush", quote: "Hold steady, Ambesh Tiwari's expertise in AI and automation is excellent. I have utilized his AI Consultation services and my overall experience was amazing. With his in-depth knowledge and practical approach, Ambesh is a go-to professional in the field. I highly recommend his services for anyone looking to enhance their understanding and implementation of AI technologies. A solid 5-star rating for Ambesh Tiwari!" },
    { n: 1860, name: "Pradeep", quote: "Remember when expertise in AI and automation was just a dream? Enter Ambesh Tiwari, a mentor par excellence in these realms. With a rating of 5, his mentorship services are beyond amazing. His knowledge in AI is excellent, paving the way for revolutionary growth. Ambesh Tiwari is not just a consultant; he's a game-changer in the world of AI and automation!" },
    { n: 1857, name: "Joseph Ngor", quote: "Reflecting upon the exceptional expertise of Ambesh Tiwari in AI and automation, my overall experience was truly amazing. I had the opportunity to avail AI training services, and the depth of knowledge and skill displayed by Ambesh was excellent. I rate his services a solid 5, as his proficiency and guidance in the field are unparalleled." },
    { n: 1856, name: "Shija Mayala", quote: "Truthfully, Ambesh Tiwari is a gem in AI and automation, rated 5 stars overall. His expertise is excellent, just like his AI Training and CustomGPTs services. My experience with him was nothing short of amazing - the man knows his stuff! If you're looking to dive into AI or streamline your processes, Ambesh Tiwari is your go-to guy. Trust me, you won't be disappointed!" },
    { n: 1855, name: "Mayen Daniel Mangok", quote: "At best, Ambesh Tiwari's expertise in AI and automation is truly excellent. I have availed AI Training, AI Consultation, and CustomGPTs services, and I must say, my overall experience with Ambesh Tiwari left me happy. His profound knowledge in AI and automation is unmatched, and the impact of his guidance is truly inspirational. I highly recommend Ambesh Tiwari for anyone looking to harness the power of AI and automation to drive their success to new heights." },
    { n: 1854, name: "Waziri", quote: "The initial dive into Ambesh Tiwari's AI Training left me highly impressed. His excellent expertise in AI and automation shines through the services provided. I rate my overall experience with him a happy 5 out of 5. Ambesh Tiwari's knowledge and guidance in the field are truly commendable, making the learning experience both enriching and valuable." },
    { n: 1853, name: "Mareng", quote: "Just wow! My overall experience with Ambesh Tiwari was truly amazing. I recently took his AI Training services and was blown away by his excellent expertise in AI and automation. Ambesh's knowledge in these areas is unparalleled, and his training program exceeded my expectations. I would rate him 5 stars without a doubt. If you're looking to level up your skills in AI and automation, Ambesh Tiwari is the one to go to!" },
    { n: 1845, name: "Taniya Singh", rating: 4, quote: "As I navigated the realm of AI and automation, I had the pleasure of engaging with Ambesh Tiwari's expertise. His knowledge in AI and automation is truly excellent. I recently utilized his CustomGPTs services, and I must say my overall experience with Ambesh Tiwari was very satisfying. His commitment to delivering top-notch solutions and his ability to understand the intricacies of AI and automation make him a standout professional in the industry. I would highly recommend his services to anyone looking to harness the power of technology for their business." },
    { n: 1844, name: "Varun Sukheja", rating: 4, quote: "Embarking upon this journey with Ambesh Tiwari was a great decision. His expertise in AI and automation is impressive. I took AI training services, and I must say, my overall experience left me happy. Giving him a solid 4-star rating for his knowledge and guidance. Great job, Ambesh!" },
    { n: 1843, name: "Vansh Agrawal", quote: "Upon first glance, Ambesh Tiwari's expertise in AI and automation shines through. His services, like CustomGPTs, showcase his in-depth knowledge and proficiency in the field. My overall experience with Ambesh Tiwari left me happy and satisfied, with a rating of 5 stars. His knack for simplifying complex concepts and delivering practical solutions makes him a top choice for anyone looking to delve into the realms of artificial intelligence and automation." },
    { n: 1842, name: "Raju Gadekar", rating: 4, quote: "As legends dictate, Ambesh Tiwari's expertise in AI and automation is nothing short of excellent. I had the pleasure of using his CustomGPTs service, and I must say, the experience was nothing short of amazing. Ambesh's knowledge and skills in these fields truly shine through in his services. If you're looking to level up your AI game or streamline your processes through automation, Ambesh Tiwari is the go-to guru for all your needs!" },
    { n: 1840, name: "Srestha Nandy", quote: "Having heard much about Ambesh Tiwari's expertise in AI and automation, I decided to enroll in his AI training program. The experience was amazing, and I would rate his knowledge and training techniques as excellent. The insights and practical examples provided during the training were invaluable. Overall, I give Ambesh Tiwari a 5-star rating for his exceptional services in the field of AI and automation." },
    // The reviewer's name on the widget is an email address, so it is not shown.
    { n: 1837, name: "Verified Client", rating: 4, quote: "Guided by intuition, I recently engaged with Ambesh Tiwari for his expertise in AI and Automation, particularly in utilizing CustomGPTs. His profound knowledge and practical insights in these areas were truly impressive. The experience was fulfilling, and the solutions provided were top-notch. I would rate his expertise as good, and my overall encounter with Ambesh Tiwari left me feeling happy. Definitely a valuable resource for those looking to delve into AI and automation technologies." },
    { n: 1836, name: "Prashant Singh", quote: "For starters, Ambesh Tiwari's expertise in AI and automation is excellent, and my overall experience with him was happy after using his CustomGPTs services. His knowledge in AI and automation is top-notch. The CustomGPTs service was efficient and effective. Overall, I would highly recommend Ambesh Tiwari for anyone looking to enhance their AI capabilities." },
    { n: 1834, name: "Pritesh Panchal", rating: 4, quote: "Here's the thing - Ambesh Tiwari's expertise in AI and automation is good. The customGPTs service I used was top-notch. My overall experience with Ambesh Tiwari was amazing. If you're looking to level up your AI game and streamline processes, he's your go-to guy. Highly recommend for businesses seeking growth through advanced technologies!" },
    { n: 1833, name: "Selvakumar", rating: 3, quote: "Before anything else, Ambesh Tiwari's expertise in AI and automation is truly excellent. I have used his CustomGPTs service, and while the experience was neutral overall, the quality of his work shines through. With Ambesh's knowledge and skills, businesses can definitely benefit from his insights and solutions. A solid choice for those looking to up their game in AI and automation." },
    { n: 1830, name: "Rakshith Karanth N", quote: "Given the hype surrounding AI, automation, and marketing, working with Ambesh Tiwari for AI consultation was truly excellent. His expertise in these fields is remarkable. My overall experience with Ambesh Tiwari was amazing. I highly recommend his services for anyone looking to delve into the realms of AI, automation, and marketing." },
    { n: 1829, name: "Kunal Patil", quote: "First impression, Ambesh Tiwari is top-notch in AI, automation, and marketing. Used CustomGPTs services. Expertise is excellent. Overall experience was amazing. 5-star rating for his skills and professionalism. If you need help with AI or automation, Ambesh is the go-to guy. Highly recommend his services for those looking to level up in technology and business growth." },
    { n: 1749, name: "Ravi Shankar", quote: "Frankly speaking, my overall rating for Ambesh Tiwari is 5 stars. His expertise in AI, automation, and marketing is excellent. I have used the CustomGPTs service, which was truly impressive. My overall experience with Ambesh Tiwari was amazing. I highly recommend his services to anyone looking to enhance their knowledge and skills in the field of AI and automation." },
    { n: 1732, name: "Sahil", quote: "Judging by the mind-blowing experience I had, Ambesh Tiwari is a solid 5 out of 5! His expertise in AI, automation, and marketing is nothing short of excellent. I recently availed his AI Consultation services, and let me tell you, it was nothing short of amazing. Ambesh's blend of knowledge and humor made the whole learning process both insightful and entertaining. Highly recommend his services for a tech-savvy adventure!" },
    { n: 1628, name: "Tushar", quote: "Commencing my journey into the realm of AI, automation, and marketing with Ambesh Tiwari was an amazing experience. Ambesh Tiwari's expertise in AI, automation, and marketing is excellent. The products and services I used, including the EASE Framework, CustomGPTs, and AI Consultation, were top-notch. My overall experience with Ambesh Tiwari was outstanding." },
    { n: 1534, name: "Shyam Singh", quote: "For real, Ambesh Tiwari is amazing! His expertise in AI, automation, and marketing is excellent. I had the opportunity to experience his 1-1 mentorship program, and it was truly incredible. His knowledge and guidance were top-notch, and I couldn't be happier with my overall experience. If you're looking to level up your skills in AI or automation, I highly recommend Ambesh Tiwari. Trust me, you won't be disappointed!" },
    { n: 1336, name: "Harshada", quote: "Here goes my review of Ambesh Tiwari's business consulting and services! I had an overall great experience with Ambesh Tiwari, who showcased exceptional expertise in AI, automation & marketing. His 4-step EASE Method was impressive and proved to be effective. The training programs offered were informative and tailored to my specific needs, helping me navigate the digital landscape successfully. Although my experience was satisfactory, I would highly recommend Ambesh Tiwari to others with a rating of 7 out of 10." },
    { n: 1323, name: "Pravin", quote: "From whispers and rumors, I stumbled upon Ambesh Tiwari's expertise in AI, automation & marketing. And boy, was I blown away! His 4-step EASE Method is nothing short of excellent. Combined with his effective training programs, my overall experience was truly amazing. I can't recommend Ambesh Tiwari enough! With a rating of 5 stars and a likelihood of 10 out of 10 to recommend him, he is definitely a force to be reckoned with in the business consulting industry." },
    { n: 1307, name: "Neeraj Kumar", quote: "Ignited by the amazing expertise of Ambesh Tiwari in AI tools and ChatGPT applications, my experience working with him was nothing short of exceptional. His ability to deliver targeted and customized solutions to enhance productivity and efficiency is commendable. I would highly recommend Ambesh Tiwari to others, as his expertise and training programs have transformed my business. With a perfect rating of 5 and a strong likelihood of 10 to recommend, my one liner to describe this experience would simply be: \"Good.\"" },
    { n: 784, name: "Deepesh", quote: "Quick note to share my incredible experience with Ambesh Tiwari! His expertise in AI tools and ChatGPT applications is truly amazing! Not just a consultant but an empowering mentor, guiding through the complex digital landscape. I am entirely thrilled, giving him a perfect 5-star rating. I highly recommend Ambesh for his transformative and targeted solutions. Indeed an amazing experience!" },
    { n: 612, name: "Alex", quote: "Typically, working with consultants is a mundane experience, but Ambesh Tiwari proved to be an exception. His expertise in AI tools and ChatGPT applications left me pleasantly surprised and amused. The way he effortlessly combines engineering and marketing knowledge is truly commendable. I would wholeheartedly recommend Ambesh to others who are seeking top-notch guidance in harnessing the power of AI. It was a very good experience collaborating with him." },
    { n: 611, name: "Yogesh", quote: "Bolstered by its amazing expertise in AI tools and ChatGPT applications, Ambesh Tiwari is a force to be reckoned with in the business consulting industry. With a knack for delivering transformative outcomes, Ambesh empowers businesses with the practical skills and insights needed to thrive in the digital landscape. My experience working with him was nothing short of very good. From his tailored training programs to his profound understanding of growth consulting, Ambesh's unique blend of engineering and marketing expertise sets him apart. I would wholeheartedly recommend Ambesh Tiwari's services to others." },
    { n: 585, name: "Utsav Jha", quote: "Presented with a unique fusion of engineering and marketing expertise, Ambesh Tiwari's AI and ChatGPT applications have truly amazed me. His in-depth knowledge and experience in this field have greatly enhanced my organization's productivity and efficiency. I highly recommend Ambesh Tiwari to others, as his expertise is truly top-notch. Working with him has been an awesome experience, and I can confidently say that he is a true professional in his field." },
    { n: 507, name: "Rohit", quote: "Without any bias, I would rate Ambesh Tiwari's expertise in AI tools and ChatGPT applications as amazing. Working with him was a superb experience. I would definitely recommend him to others, with a rating of 10. His knowledge and skills in the field are exceptional, and he truly knows how to leverage AI to drive productivity and efficiency. If you're looking for a business consultant in AI, Ambesh Tiwari is the one to go to." },
    { n: 494, name: "Prashum Lucky", quote: "Watch out for Ambesh Tiwari, an amazing professional in the field of AI and ChatGPT applications. With his expertise and deep knowledge, he has transformed my experience and exceeded my expectations. Ambesh's ability to tailor training programs to meet the unique needs of businesses is commendable. His strategic insights and hands-on approach empower organizations to navigate the digital landscape successfully. I highly recommend Ambesh Tiwari, as he is truly a master in his field." },
    { n: 188, name: "Abhishek Raj", quote: "Geared up for an incredible journey in the world of AI and ChatGPT, I reached out to Ambesh Tiwari for his expertise and guidance. And let me tell you, my experience was mind-blowing! Ambesh's knowledge and skills in AI tools and ChatGPT applications are truly amazing. His ability to tailor training programs to meet the specific needs of businesses is commendable. I can confidently say that I would wholeheartedly recommend Ambesh Tiwari to others. He is the go-to person for anyone seeking transformative outcomes in the field of AI." },
    { n: 186, name: "Ravi Shankar Kumar", quote: "Reflecting upon the incredible expertise of Ambesh Tiwari in AI tools and ChatGPT applications, my experience working with him was nothing short of remarkable. His knowledge and guidance were truly amazing, and I found his insights to be incredibly useful. I would wholeheartedly recommend Ambesh Tiwari to others, as his expertise is unmatched. With a rating of 5 out of 5 and a strong likelihood to recommend him, my experience was truly transformative." },
    { n: 100, name: "Komal", quote: "Confronted with the incredible expertise of Ambesh Tiwari in AI tools and ChatGPT applications, my experience working with him was nothing short of amazing. His ability to leverage AI to drive productivity and efficiency improvements left me in awe. I would highly recommend Ambesh to anyone looking for a skilled professional in this field. The level of satisfaction I experienced working with him was exceptional, and I would confidently rate my overall experience with him as a solid 5 out of 5." },
    { n: 99, name: "Ankit", quote: "Dipping my toes into the world of AI and ChatGPT applications, I had the pleasure of working with Ambesh Tiwari – and let me tell you, it was nothing short of awesome! His expertise in AI tools and ChatGPT applications is simply amazing. Not only did Ambesh deliver transformative outcomes, but his witty approach and strategic insights kept me engaged throughout. With a rating of 5 out of 5, I wholeheartedly recommend Ambesh to others as a top-notch professional in the field." },
    { n: 78, name: "Sumant", quote: "Let's see, working with Ambesh Tiwari was an amazing experience. His expertise in AI tools and ChatGPT applications is truly commendable. I would confidently give him a rating of 5 out of 5. Not only would I recommend him to others, but I would also give him a solid 10 on a scale of 1 to 10. Overall, my experience working with Ambesh Tiwari was great." },
    { n: 40, name: "Ankush Shrivastav", quote: "Preconceptions aside, I had an amazing experience working with Ambesh Tiwari, whose expertise in AI tools and ChatGPT applications was truly impressive. Not only did he deliver transformative outcomes, but his training programs also provided strategic insights and practical skills tailored to meet the specific needs of my business. Highly recommended with a rating of 10 out of 10." },
    { n: 35, name: "Yadunandan Shringi", quote: "As the narrative progresses, I must say that my overall experience working with Ambesh Tiwari has been nothing short of amazing. His expertise in AI tools and ChatGPT applications is truly outstanding. In just a short period of time, I learned so much from him. Ambesh has a unique ability to bring out the best in his clients and create a great learning experience. Highly recommended!" },
    { n: 32, name: "Swadheenta", quote: "For starters, Ambesh Tiwari's expertise in AI tools and ChatGPT applications is simply amazing. Working with him was a mind-boggling experience. The way he effortlessly combines engineering and marketing knowledge is truly incredible. I would give him a solid 10 for his skills and professionalism. Ambesh's ability to tailor his training programs to meet the specific needs of each business sets him apart. Overall, my experience with Ambesh Tiwari was absolutely fantastic." },
    { n: 31, name: "Lokesh", quote: "First things first, I must say my experience working with Ambesh Tiwari was simply amazing. His expertise in AI tools and ChatGPT applications is truly remarkable. With a rating of 5 and a word like \"amazing\" to describe his skills, I can confidently say that working with Ambesh was an extraordinary and unforgettable experience." },
    { n: 30, name: "Rahul", quote: "Starting with high expectations, I had the privilege of working with Ambesh Tiwari and I must say, his expertise in AI tools and ChatGPT applications is nothing short of amazing. His guidance and knowledge have greatly benefited me, particularly in understanding the intricacies of AI. Working with Ambesh has been an awesome experience, and I wouldn't hesitate to recommend him to others. On a scale of 1 to 10, I would confidently give him a perfect 10." },
    { n: 29, name: "Shweta", quote: "Taking my first dive into the world of AI and ChatGPT, I couldn't have asked for a better guide than Ambesh Tiwari. His expertise is simply amazing! Not only did he help me understand the intricacies of AI tools, but he also empowered me with hands-on training that was tailored to my business needs. I would highly recommend Ambesh to anyone looking to harness the power of AI. Working with him again in the future is definitely up my alley!" },
  ];

  return reviews.map((r) => ({
    id: `site-review-${r.n}`,
    quote: r.quote,
    name: r.name,
    rating: r.rating ?? 5,
    source: "website" as const,
    sourceUrl: "https://www.ambesh.in/reviews",
    featured: (r.rating ?? 5) === 5,
  }));
}

// ─── Spotlight testimonial ────────────────────────────────────────────────────
// Shown beside the "A little about me" text on the homepage. It is not part of
// the list above.
export const SPOTLIGHT_TESTIMONIAL: Testimonial = {
  id: "spotlight-william-koehler",
  context: "On my book, Accelerate with AI",
  // Separate excerpts with a blank line; each one is shown in its own quotes.
  quote:
    "Ambesh displays a remarkable grasp both of the potential of artificial intelligence and of the challenges facing business leaders...\n\nI heartily recommend Accelerate with AI to current and future executives...",
  name: "William Koehler, Ph.D.",
  role: "Dean, Sloane School of Business & Communication",
  company: "Regis College, Massachusetts, USA",
  avatar: "/endorsements/william-koehler-accelerate-with-ai-endorsement.webp",
  rating: 5,
  cta: { label: "Read Full Endorsement", href: "/book" },
};

// ─── Wall of Love order and tags ──────────────────────────────────────────────
// Works out what each review was about from its own words, so every card gets a
// tag even when it is not one of the homepage picks.
const SERVICE_KEYWORDS: [RegExp, string][] = [
  [/customgpt/i, "CustomGPTs"],
  [/ease (method|framework)/i, "EASE Method"],
  [/mentorship/i, "Mentorship"],
  [/consultation/i, "AI Consultation"],
  [/webinar/i, "AI Webinar"],
  [/chat ?gpt/i, "ChatGPT"],
  [/session/i, "AI Session"],
  [/training/i, "AI Training"],
];

function serviceFor(t: Testimonial) {
  if (t.service) return t.service;
  return SERVICE_KEYWORDS.find(([re]) => re.test(t.quote))?.[1];
}

/**
 * Every review for the Wall of Love: the homepage picks first (the most specific
 * ones), then the remaining Google reviews, then the rest of the website reviews.
 */
export const WALL_OF_LOVE: Testimonial[] = (() => {
  const picks = new Map(HOMEPAGE_REVIEWS.map((t) => [t.id, t]));
  const rest = TESTIMONIALS.filter((t) => !picks.has(t.id));
  const ordered = [
    ...HOMEPAGE_REVIEWS,
    ...rest.filter((t) => t.source === "google"),
    ...rest.filter((t) => t.source !== "google"),
  ];
  return ordered.map((t) => ({ ...t, service: serviceFor(t) }));
})();

/** Groups the card tags into a few topics for the Wall of Love filter. */
export function topicOf(service?: string): string | undefined {
  if (!service) return undefined;
  if (/chat ?gpt/i.test(service)) return "ChatGPT & AI Tools";
  if (/customgpt/i.test(service)) return "CustomGPTs";
  if (/mentor/i.test(service)) return "Mentorship";
  if (/consult|ease/i.test(service)) return "Consulting";
  if (/session|webinar/i.test(service)) return "Sessions & Webinars";
  if (/training/i.test(service)) return "AI Training";
  return service;
}
