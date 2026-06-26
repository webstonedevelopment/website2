import { Marquee } from "@/components/marquee";

/**
 * Honest credibility: the real tools we build and run things on. Not a faked
 * "trusted by" client wall. Logos come from Simple Icons (single-colour SVG).
 */
const tools = [
  { slug: "nextdotjs", name: "Next.js" },
  { slug: "vercel", name: "Vercel" },
  { slug: "figma", name: "Figma" },
  { slug: "shopify", name: "Shopify" },
  { slug: "cloudflare", name: "Cloudflare" },
  { slug: "stripe", name: "Stripe" },
  { slug: "wordpress", name: "WordPress" },
  { slug: "googleanalytics", name: "Google Analytics" },
  { slug: "adobe", name: "Adobe" },
  { slug: "meta", name: "Meta" },
  { slug: "notion", name: "Notion" },
  { slug: "framer", name: "Framer" },
];

export function StackMarquee() {
  return (
    <section className="relative border-y border-line py-14">
      <div className="mx-auto mb-10 w-full max-w-7xl px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink/40">
          The tools we build and run things on
        </p>
      </div>

      <Marquee duration={45}>
        {tools.map((tool) => (
          <span key={tool.slug} className="mx-10 inline-flex shrink-0 items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://cdn.simpleicons.org/${tool.slug}/f4f3ef`}
              alt={tool.name}
              width={28}
              height={28}
              loading="lazy"
              className="h-7 w-auto opacity-45 transition-opacity duration-300 hover:opacity-90"
            />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
