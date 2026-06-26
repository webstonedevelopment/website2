/**
 * ============================================================
 *  PLACEHOLDER PRICING - replace with your real numbers.
 *  The structure (setup fee + monthly care, three tiers + custom)
 *  fits the "we run everything, you never see a dashboard" model.
 *  Change `currency`, the `setup` / `monthly` values, and the
 *  feature lists. Set a value to null to show "Custom".
 * ============================================================
 */

export const currency = "$"; // TODO: set your currency symbol

export type Tier = {
  id: string;
  name: string;
  tagline: string;
  setup: number | null;
  monthly: number | null;
  blurb: string;
  features: string[];
  highlight?: boolean;
  ctaLabel: string;
};

export const tiers: Tier[] = [
  {
    id: "launch",
    name: "Launch",
    tagline: "Get online, properly.",
    setup: 2400,
    monthly: 90,
    blurb:
      "For a business that needs a real website and wants it handled. We design, build and launch, then keep it live and edited.",
    features: [
      "Up to 5 page custom website",
      "Domain bought and managed",
      "Hosting and uptime",
      "1 business email inbox",
      "Edits handled for you",
      "Launch in 2 to 3 weeks",
    ],
    ctaLabel: "Start with Launch",
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "Be found and keep moving.",
    setup: 4800,
    monthly: 420,
    blurb:
      "Everything in Launch, plus the search and social work that turns a site into a steady source of customers.",
    features: [
      "Everything in Launch",
      "Up to 12 pages",
      "SEO and AI search, ongoing",
      "5 business email inboxes",
      "Monthly content and reporting",
      "Priority same-day edits",
    ],
    highlight: true,
    ctaLabel: "Start with Growth",
  },
  {
    id: "studio",
    name: "Studio",
    tagline: "Your whole marketing team.",
    setup: null,
    monthly: null,
    blurb:
      "The full studio on retainer. Web, brand, search and social run as one. Built for businesses that want it all off their plate.",
    features: [
      "Everything in Growth",
      "Full brand and logo system",
      "Social media fully managed",
      "Unlimited pages and edits",
      "A named lead and design team",
      "Quarterly strategy sessions",
    ],
    ctaLabel: "Talk to the studio",
  },
];

export type Faq = { q: string; a: string };

export const pricingFaqs: Faq[] = [
  {
    q: "Do I ever have to log in to anything?",
    a: "No. That is the whole point. We own and run your domain, hosting and email behind the scenes. You message us, we make the change. You keep full ownership of everything, you just never have to touch the controls.",
  },
  {
    q: "What does the setup fee cover?",
    a: "The design and build of your site and brand work, plus getting your domain, hosting and email set up correctly. It is a one-time cost. After that, the monthly fee keeps everything live, updated and looked after.",
  },
  {
    q: "Can I change plan later?",
    a: "Yes, any time. Most businesses start on Launch or Growth and move up as they grow. There is no penalty for moving and nothing to migrate, because we handle it all.",
  },
  {
    q: "Who owns the website and accounts?",
    a: "You do. The domain, the site, the brand files and the social accounts are yours. We manage them on your behalf, and if you ever leave, you take everything with you.",
  },
  {
    q: "Is there a contract?",
    a: "The monthly care runs month to month after the first few months. We would rather keep you because the work is good than because a contract traps you.",
  },
];
