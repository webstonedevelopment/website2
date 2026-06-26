import { Hero } from "@/components/home/hero";
import { StackMarquee } from "@/components/home/stack-marquee";
import { Services } from "@/components/home/services";
import { Process } from "@/components/home/process";
import { Studio } from "@/components/home/studio";
import { FeaturedWork } from "@/components/home/featured-work";
import { Testimonials } from "@/components/home/testimonials";
import { PricingTeaser } from "@/components/home/pricing-teaser";
import { ClosingCta } from "@/components/home/closing-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <StackMarquee />
      <Services />
      <Process />
      <Studio />
      <FeaturedWork />
      <Testimonials />
      <PricingTeaser />
      <ClosingCta />
    </>
  );
}
