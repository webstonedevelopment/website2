import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/reveal";
import { tiers, currency } from "@/lib/pricing";
import { cn } from "@/lib/utils";

export function PricingTeaser() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-tight">
            One clear price. Everything looked after.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/60">
            A one-time setup to design and build, then a flat monthly fee that
            keeps it all live and cared for. No surprise invoices, no logins.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {tiers.map((tier, i) => (
            <Reveal key={tier.id} delay={i * 0.06}>
              <Link
                href="/pricing"
                className={cn(
                  "group flex h-full flex-col rounded-[1.5rem] border p-7 transition-all duration-300 ease-fluid hover:-translate-y-0.5",
                  tier.highlight
                    ? "border-accent/40 bg-card-2 hover:border-accent/60"
                    : "border-line bg-card hover:border-line-strong",
                )}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-semibold tracking-tight">
                    {tier.name}
                  </h3>
                  {tier.highlight && (
                    <span className="rounded-full bg-accent/15 px-2.5 py-1 text-[11px] font-medium text-accent">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-ink/50">{tier.tagline}</p>
                <div className="mt-6">
                  {tier.monthly === null ? (
                    <span className="font-display text-3xl font-semibold tracking-tight">
                      Custom
                    </span>
                  ) : (
                    <span className="font-display text-3xl font-semibold tracking-tight">
                      {currency}
                      {tier.monthly.toLocaleString("en-US")}
                      <span className="text-base font-normal text-ink/50">
                        {" "}
                        / mo
                      </span>
                    </span>
                  )}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <Link
            href="/pricing"
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink/70 transition-colors hover:text-ink"
          >
            See what is included in each plan
            <ArrowRight
              weight="bold"
              className="h-4 w-4 transition-transform duration-300 ease-fluid group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
