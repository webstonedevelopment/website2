/**
 * ============================================================
 *  SAMPLE WORK - replace with real projects.
 *  Every field here is placeholder content so the "Work" page
 *  renders fully. Swap titles, clients, images and results for
 *  real ones. To use a real image, set `image` to an absolute
 *  URL or a file in /public and drop `imageSeed`.
 * ============================================================
 */

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  categories: string[];
  summary: string;
  result: string;
  services: string[];
  imageSeed: string;
  image?: string;
};

export const projectCategories = [
  "All",
  "Web",
  "Brand",
  "SEO",
  "Social",
] as const;

export const projects: Project[] = [
  {
    slug: "north-lane-coffee",
    title: "A roastery that sells out online",
    client: "North Lane Coffee",
    year: "2025",
    categories: ["Web", "Brand", "SEO"],
    summary:
      "A new identity and a fast shop for a specialty roaster. Built to take orders while they sleep and rank for every bean they carry.",
    result: "3.1x online orders in the first quarter",
    services: ["Web development", "Logo and brand design", "SEO and AI search"],
    imageSeed: "north-lane-coffee-roastery",
  },
  {
    slug: "atlas-dental",
    title: "A clinic booked two weeks out",
    client: "Atlas Dental",
    year: "2025",
    categories: ["Web", "SEO"],
    summary:
      "A calm, trustworthy site for a growing dental practice, tuned so local patients find them first and book without calling.",
    result: "Top three local search in 9 weeks",
    services: ["Web development", "SEO and AI search"],
    imageSeed: "atlas-dental-clinic",
  },
  {
    slug: "verde-landscaping",
    title: "From flyers to a full pipeline",
    client: "Verdé Landscaping",
    year: "2024",
    categories: ["Web", "Brand", "Social"],
    summary:
      "A landscaping crew with great work and no way to show it. We gave them a brand, a portfolio site, and a social rhythm that keeps the quotes coming.",
    result: "Quote requests up 4x year on year",
    services: ["Logo and brand design", "Web development", "Social media management"],
    imageSeed: "verde-landscaping-garden",
  },
  {
    slug: "harborline-studio",
    title: "An interiors studio that looks the part",
    client: "Harborline Interiors",
    year: "2024",
    categories: ["Web", "Brand"],
    summary:
      "An editorial portfolio for a high-end interiors studio. Every project page is a slow, considered scroll that matches their work.",
    result: "Average session over four minutes",
    services: ["Web development", "Logo and brand design"],
    imageSeed: "harborline-interiors-room",
  },
  {
    slug: "mesa-fitness",
    title: "A gym people actually find",
    client: "Mesa Strength",
    year: "2025",
    categories: ["Web", "SEO", "Social"],
    summary:
      "A bold site and a steady social presence for an independent strength gym. Memberships now start online before the first visit.",
    result: "1.9x trial sign-ups from search",
    services: ["Web development", "SEO and AI search", "Social media management"],
    imageSeed: "mesa-strength-gym",
  },
  {
    slug: "fjord-architects",
    title: "A practice that wins bigger briefs",
    client: "Fjord Architects",
    year: "2024",
    categories: ["Web", "Brand"],
    summary:
      "A quiet, confident identity and site for an architecture practice. Built to make the work feel as serious as it is.",
    result: "Two flagship commissions in six months",
    services: ["Logo and brand design", "Web development"],
    imageSeed: "fjord-architecture-building",
  },
];
