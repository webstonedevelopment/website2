/**
 * How we work. Rendered as a pinned sticky-stack on the home page.
 * Keep titles to one or two words (verb-noun), bodies short.
 */

export type ProcessStep = {
  k: string;
  title: string;
  body: string;
};

export const processSteps: ProcessStep[] = [
  {
    k: "01",
    title: "Talk it through",
    body: "We start with a real conversation about your business, your customers, and what you actually need. No forms shouting into the void. You tell us where you want to get to, we tell you the honest way there.",
  },
  {
    k: "02",
    title: "Plan and design",
    body: "We map the work and design it in front of you. Pages, brand, search, social, whatever your project covers. You see it, you shape it, you sign off. Nothing gets built that you have not already loved.",
  },
  {
    k: "03",
    title: "Build and launch",
    body: "We build it properly and put it live. Domain, hosting, email, the technical parts you should never have to think about. We handle every account so you never log in to anything.",
  },
  {
    k: "04",
    title: "Run and grow",
    body: "Launch is the start. We keep the site healthy, push your search rankings, and keep your social moving. Need a change? You send a message. It is done that day, not next sprint.",
  },
];
