/**
 * Global site config. Edit the values flagged with TODO when the real
 * brand details (contact address, socials, exact stats) are confirmed.
 */

export const site = {
  name: "Webstrakt",
  // Used in the <title> template and OG tags.
  shortTagline: "All-in-one marketing studio",
  description:
    "Webstrakt is an all-in-one marketing studio. We design, build, launch and run your website, your search presence, your brand and your social. You never touch a dashboard.",
  // TODO: set to the live production domain before launch.
  url: "https://webstrakt.com",
  // TODO: confirm the real inbox.
  email: "hello@webstrakt.com",
  // TODO: confirm real handles. Leave href empty to hide a row.
  socials: [
    { label: "Instagram", href: "" },
    { label: "LinkedIn", href: "" },
    { label: "X", href: "" },
    { label: "Dribbble", href: "" },
  ],
} as const;

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
] as const;

/** The single contact CTA used everywhere (one label per intent). */
export const primaryCta = { label: "Start a project", href: "/start" } as const;

export const footerNav = [
  {
    title: "Studio",
    links: [
      { label: "Services", href: "/#services" },
      { label: "How we work", href: "/#process" },
      { label: "The studio", href: "/#studio" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Work", href: "/work" },
      { label: "Pricing", href: "/pricing" },
      { label: "Start a project", href: "/start" },
    ],
  },
] as const;
