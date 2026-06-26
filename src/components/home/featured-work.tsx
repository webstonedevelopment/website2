import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/reveal";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";

export function FeaturedWork() {
  const featured = projects.slice(0, 3);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-xl font-display text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-tight">
            Work we are proud to put our name on.
          </h2>
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink/70 transition-colors hover:text-ink"
          >
            All work
            <ArrowRight
              weight="bold"
              className="h-4 w-4 transition-transform duration-300 ease-fluid group-hover:translate-x-1"
            />
          </Link>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08}>
              <ProjectCard project={project} priority={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
