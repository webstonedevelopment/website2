import Image from "next/image";
import { TrendUp } from "@phosphor-icons/react/dist/ssr";
import type { Project } from "@/lib/projects";

export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const src =
    project.image ??
    `https://picsum.photos/seed/${project.imageSeed}/1000/750`;

  return (
    <article className="group">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-line">
        <Image
          src={src}
          alt={`${project.title}, work for ${project.client}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="photo-treat object-cover"
          priority={priority}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/40 to-transparent" />
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-semibold tracking-tight">
            {project.title}
          </h3>
          <p className="mt-0.5 text-sm text-ink/45">{project.client}</p>
        </div>
        <span className="shrink-0 font-mono text-xs text-ink/40">
          {project.year}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-ink/55">
        {project.summary}
      </p>

      <div className="mt-4 flex items-center gap-2 text-accent">
        <TrendUp weight="bold" className="h-4 w-4 shrink-0" />
        <span className="text-sm font-medium">{project.result}</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.categories.map((c) => (
          <span
            key={c}
            className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/50"
          >
            {c}
          </span>
        ))}
      </div>
    </article>
  );
}
