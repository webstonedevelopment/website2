/**
 * ============================================================
 *  SAMPLE TESTIMONIALS - replace with real client words.
 *  Keep each quote to three lines or fewer. Attribution should
 *  be a real name, role and company once you have permission.
 * ============================================================
 */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We sent one message and our whole site was updated by lunch. I have never logged into anything. It just works.",
    name: "Dani Reuben",
    role: "Owner, North Lane Coffee",
  },
  {
    quote:
      "They built the brand, the site and got us ranking. We finally look like the practice we actually are.",
    name: "Dr. Sara Okafor",
    role: "Founder, Atlas Dental",
  },
  {
    quote:
      "I used to dread the technical side. Now it is simply not my problem. The bookings just come in.",
    name: "Marco Vella",
    role: "Director, Mesa Strength",
  },
  {
    quote:
      "Same-day changes, real strategy, and a team that treats our business like theirs. Worth every cent.",
    name: "Helena Brandt",
    role: "Principal, Fjord Architects",
  },
];
