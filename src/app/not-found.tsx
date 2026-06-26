import Link from "next/link";
import { CtaLink } from "@/components/cta-link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-[130px]"
      />
      <div className="relative mx-auto w-full max-w-2xl px-5 text-center sm:px-8">
        <p className="font-mono text-sm uppercase tracking-[0.18em] text-accent">
          404
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,4rem)] font-semibold leading-[1] tracking-tight">
          This page wandered off.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-ink/60">
          The link is broken or the page has moved. Let us point you back to
          something useful.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <CtaLink href="/" className="text-base">
            Back home
          </CtaLink>
          <Link
            href="/work"
            className="rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-ink/[0.04]"
          >
            See our work
          </Link>
        </div>
      </div>
    </section>
  );
}
