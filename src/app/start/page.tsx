import type { Metadata } from "next";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { StartForm } from "@/components/start/start-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell Webstrakt about your business. One conversation to see if we are a fit. No obligation, no jargon, and a reply within one business day.",
};

const reassurances = [
  "A real person replies within one business day",
  "No obligation and no hard sell, ever",
  "You keep full ownership of everything we build",
];

export default function StartPage() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-accent/[0.07] blur-[130px]"
      />
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink/45">
            Start a project
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4rem)] font-semibold leading-[0.98] tracking-tight">
            Tell us about your business.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/60">
            A few quick questions so we arrive at our first conversation already
            understanding you. It takes about two minutes.
          </p>

          <ul className="mt-9 space-y-3.5">
            {reassurances.map((r) => (
              <li key={r} className="flex items-start gap-3 text-[15px] text-ink/75">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Check weight="bold" className="h-3 w-3" />
                </span>
                {r}
              </li>
            ))}
          </ul>

          <p className="mt-9 text-sm text-ink/45">
            Prefer email? Reach us at{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {site.email}
            </a>
          </p>
        </div>

        <StartForm />
      </div>
    </section>
  );
}
