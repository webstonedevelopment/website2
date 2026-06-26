import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { PriceCard } from "@/components/pricing/price-card";
import { Faq } from "@/components/pricing/faq";
import { ClosingCta } from "@/components/home/closing-cta";
import { Reveal } from "@/components/reveal";
import { tiers, pricingFaqs } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple pricing from Webstrakt. A one-time setup to design and build, then a flat monthly fee that keeps your website, search, brand and social running.",
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Simple pricing, everything handled."
        intro="A one-time setup covers the design and build. A flat monthly fee keeps everything live, updated and looked after. You own it all and never touch a control panel."
      />

      <section className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <Reveal key={tier.id} delay={i * 0.06} className="h-full">
              <PriceCard tier={tier} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <h2 className="font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.02] tracking-tight">
            Questions, answered straight.
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <Faq faqs={pricingFaqs} className="mt-10" />
        </Reveal>
      </section>

      <ClosingCta />
    </>
  );
}
