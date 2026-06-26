"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Check } from "@phosphor-icons/react";
import { CtaLink } from "@/components/cta-link";
import { primaryCta } from "@/lib/site";

export function Hero() {
  const reduce = useReducedMotion();

  const ease = [0.16, 1, 0.3, 1] as const;
  const rise = (delay: number) =>
    reduce
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 26, filter: "blur(8px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.85, delay, ease },
        };

  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden pt-28 pb-16">
      {/* Accent glow + vignette. Decorative, behind everything. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[44rem] w-[44rem] -translate-x-1/2 rounded-full bg-accent/12 blur-[140px]" />
        <div className="absolute bottom-0 right-[-10%] h-[30rem] w-[30rem] rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,transparent_55%,rgba(11,11,12,0.7))]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.span
            {...rise(0)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-ink/[0.03] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/60"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            All-in-one marketing studio
          </motion.span>

          <motion.h1
            {...rise(0.08)}
            className="mt-6 max-w-[16ch] font-display text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.98] tracking-tight"
          >
            You never have to see a{" "}
            <span className="text-accent">dashboard.</span>
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="mt-7 max-w-[46ch] text-lg leading-relaxed text-ink/65"
          >
            Webstrakt designs, builds and runs your website, search, brand and
            social. You message us. We handle the rest.
          </motion.p>

          <motion.div
            {...rise(0.24)}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <CtaLink href={primaryCta.href} className="text-base">
              {primaryCta.label}
            </CtaLink>
            <CtaLink href="/work" variant="secondary" className="text-base">
              See our work
            </CtaLink>
          </motion.div>
        </div>

        {/* Art-directed visual: a framed shot with a floating status card. */}
        <motion.div
          {...rise(0.2)}
          className="relative hidden lg:block"
          aria-hidden
        >
          <FloatVisual reduce={!!reduce} />
        </motion.div>
      </div>
    </section>
  );
}

function FloatVisual({ reduce }: { reduce: boolean }) {
  const float = reduce
    ? {}
    : {
        animate: { y: [0, -12, 0] },
        transition: { duration: 7, repeat: Infinity, ease: "easeInOut" as const },
      };
  const floatCard = reduce
    ? {}
    : {
        animate: { y: [0, 10, 0] },
        transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const },
      };

  return (
    <div className="relative ml-auto w-full max-w-md">
      <motion.div {...float} className="bezel">
        <div className="bezel-core relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://picsum.photos/seed/webstrakt-studio-hero/900/1125"
            alt=""
            fill
            sizes="(min-width: 1024px) 28rem, 0px"
            className="photo-treat object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
        </div>
      </motion.div>

      <motion.div
        {...floatCard}
        className="glass absolute -bottom-6 -left-8 max-w-[15rem] rounded-2xl p-4"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-on-accent">
            <Check weight="bold" className="h-4 w-4" />
          </span>
          <span className="font-display text-sm font-medium text-ink">
            Everything handled
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-ink/55">
          Domain, hosting, email and edits. Running quietly in the background.
        </p>
      </motion.div>
    </div>
  );
}
