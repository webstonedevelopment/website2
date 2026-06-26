import { Reveal } from "@/components/reveal";
import { CtaLink } from "@/components/cta-link";
import { primaryCta } from "@/lib/site";

export function ClosingCta() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.09] blur-[130px]" />
      </div>

      <div className="relative mx-auto w-full max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="font-display text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[0.98] tracking-tight">
            Tell us about your business.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/65">
            One conversation is all it takes to see if we are a fit. No pressure,
            no jargon, no dashboard. Just a plan for getting you where you want
            to be.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <CtaLink href={primaryCta.href} className="text-base">
              {primaryCta.label}
            </CtaLink>
            <CtaLink href="/pricing" variant="secondary" className="text-base">
              See pricing
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
