import { Reveal } from "@/components/reveal";
import { studioStats, studioCopy } from "@/lib/studio";

export function Studio() {
  return (
    <section
      id="studio"
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-accent/[0.05] blur-[120px]"
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-tight">
            {studioCopy.heading}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/60">
            {studioCopy.body}
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
          {studioStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <div className="border-t border-line pt-6">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
                    {stat.value}
                  </span>
                  {stat.unit && (
                    <span className="font-mono text-sm text-accent">
                      {stat.unit}
                    </span>
                  )}
                </div>
                <p className="mt-4 max-w-[26ch] text-sm leading-relaxed text-ink/55">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
