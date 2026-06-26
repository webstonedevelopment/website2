"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "motion/react";
import { processSteps } from "@/lib/process";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const stepImages = [
  "webstrakt-process-talk",
  "webstrakt-process-design",
  "webstrakt-process-build",
  "webstrakt-process-grow",
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  useGSAP(
    () => {
      if (reduce) return;
      const cards = gsap.utils.toArray<HTMLElement>(".process-step");

      cards.forEach((card, i) => {
        // Reveal each step as it enters. Motivation: sequencing the story.
        gsap.from(card, {
          opacity: 0,
          y: 48,
          filter: "blur(6px)",
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 82%" },
        });
        // Drive the active marker on the left as steps cross center.
        ScrollTrigger.create({
          trigger: card,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActive(i),
          onEnterBack: () => setActive(i),
        });
      });

      // Scrubbed progress rail.
      if (fillRef.current) {
        gsap.fromTo(
          fillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 40%",
              end: "bottom 75%",
              scrub: true,
            },
          },
        );
      }
    },
    { scope: ref, dependencies: [reduce] },
  );

  return (
    <section id="process" ref={ref} className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Sticky narrative panel */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-display text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-tight">
              We are with you the whole way.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/60">
              From the first call to the thousandth edit, the same small team
              owns your work. Here is how a project actually runs.
            </p>
            <ol className="mt-10 hidden space-y-2 lg:block">
              {processSteps.map((s, i) => (
                <li
                  key={s.k}
                  className={cn(
                    "flex items-center gap-3 text-base transition-colors duration-300",
                    i === active ? "text-ink" : "text-ink/35",
                  )}
                >
                  <span className="font-mono text-xs">{s.k}</span>
                  <span
                    className={cn(
                      "h-px w-6 transition-all duration-300",
                      i === active ? "bg-accent" : "bg-line-strong",
                    )}
                  />
                  <span className="font-display font-medium tracking-tight">
                    {s.title}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Scrolling steps */}
          <div className="relative">
            <div className="absolute left-0 top-2 hidden h-[calc(100%-1rem)] w-px bg-line lg:block">
              <div ref={fillRef} className="h-full w-px origin-top bg-accent" />
            </div>

            <div className="space-y-14 lg:space-y-24 lg:pl-12">
              {processSteps.map((s, i) => (
                <div key={s.k} className="process-step">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-sm text-accent">{s.k}</span>
                    <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                      {s.title}
                    </h3>
                  </div>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/60">
                    {s.body}
                  </p>
                  <div className="mt-6 overflow-hidden rounded-[1.25rem] border border-line">
                    <div className="relative aspect-[16/8]">
                      <Image
                        src={`https://picsum.photos/seed/${stepImages[i]}/1100/560`}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 40rem, 100vw"
                        className="photo-treat object-cover"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
