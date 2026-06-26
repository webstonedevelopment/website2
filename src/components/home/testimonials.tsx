"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { testimonials } from "@/lib/testimonials";
import { cn } from "@/lib/utils";

const INTERVAL = 6500;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = testimonials.length;

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + count) % count),
    [count],
  );

  // Auto-advance, paused on hover and when the tab is hidden (Emil: handle
  // edge cases invisibly).
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (paused || reduce) return;
    function tick() {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }
    timer.current = setInterval(tick, INTERVAL);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, reduce, count]);

  const current = testimonials[index];

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-4xl px-5 text-center sm:px-8">
        <span
          aria-hidden
          className="font-display text-7xl leading-none text-accent/30"
        >
          {"“"}
        </span>

        <div
          className="relative mt-2 min-h-[13rem] sm:min-h-[11rem]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, filter: "blur(6px)" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-display text-[clamp(1.5rem,3.2vw,2.4rem)] font-medium leading-[1.18] tracking-tight text-balance">
                {current.quote}
              </p>
              <footer className="mt-7">
                <span className="font-medium text-ink">{current.name}</span>
                <span className="mx-2 text-ink/30">/</span>
                <span className="text-ink/55">{current.role}</span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-5">
          <CarouselButton label="Previous testimonial" onClick={() => go(-1)}>
            <ArrowLeft weight="bold" className="h-4 w-4" />
          </CarouselButton>

          <div className="flex items-center gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300 ease-fluid",
                  i === index
                    ? "w-6 bg-accent"
                    : "w-1.5 bg-ink/25 hover:bg-ink/50",
                )}
              />
            ))}
          </div>

          <CarouselButton label="Next testimonial" onClick={() => go(1)}>
            <ArrowRight weight="bold" className="h-4 w-4" />
          </CarouselButton>
        </div>
      </div>
    </section>
  );
}

function CarouselButton({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink/70 transition-all duration-200 ease-fluid hover:border-ink/40 hover:text-ink active:scale-95"
    >
      {children}
    </button>
  );
}
