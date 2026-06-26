/**
 * The four service lines. `feature: true` makes web development the large
 * cell in the bento grid. Edit copy freely.
 */

export type Service = {
  id: string;
  name: string;
  short: string;
  body: string;
  includes: string[];
  feature?: boolean;
  imageSeed: string;
};

export const services: Service[] = [
  {
    id: "web",
    name: "Web development",
    short: "Design, build, launch, and keep it running.",
    body: "Your site, end to end. We design it, build it fast, and put it live. We buy and manage your domain, set up hosting, and run your business email. When something needs changing, you message us and it is done. No dashboards, no logins, no plugins to babysit.",
    includes: [
      "Design and build",
      "Domain buying and management",
      "Hosting and uptime",
      "Business email setup",
      "Ongoing edits and care",
    ],
    feature: true,
    imageSeed: "webstrakt-studio-screen",
  },
  {
    id: "seo",
    name: "SEO and AI search",
    short: "Get found on Google and inside AI answers.",
    body: "We make your site rank in classic search and surface inside AI assistants like ChatGPT and Google AI Overviews. Technical fixes, content that answers real questions, and the structured data that machines read.",
    includes: [
      "Technical SEO",
      "Answer-ready content",
      "AI search visibility",
      "Monthly reporting",
    ],
    imageSeed: "webstrakt-search-signal",
  },
  {
    id: "brand",
    name: "Logo and brand design",
    short: "A real identity from a real design team.",
    body: "Our in-house design team builds the mark, the type, the colour, and the rules that hold it all together. One identity that works on a sign, a screen, and a story.",
    includes: ["Logo and marks", "Type and colour system", "Brand guidelines"],
    imageSeed: "webstrakt-brand-board",
  },
  {
    id: "social",
    name: "Social media management",
    short: "Posts, planning, and replies handled.",
    body: "We plan the calendar, make the posts, and keep the accounts moving so they actually look alive. You approve, we publish, we report back.",
    includes: ["Content calendar", "Post design", "Publishing and replies"],
    imageSeed: "webstrakt-social-grid",
  },
];
