import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden pt-36 pb-12 sm:pt-44 sm:pb-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[32rem] w-[44rem] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[130px]"
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          {eyebrow && (
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink/45">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.6rem,6vw,4.5rem)] font-semibold leading-[0.98] tracking-tight">
            {title}
          </h1>
          {intro && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/60">
              {intro}
            </p>
          )}
          {children}
        </Reveal>
      </div>
    </header>
  );
}
