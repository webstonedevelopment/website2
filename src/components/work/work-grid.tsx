"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ProjectCard } from "@/components/project-card";
import { projects, projectCategories } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function WorkGrid() {
  const [cat, setCat] = useState<string>("All");
  const reduce = useReducedMotion();

  const filtered =
    cat === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(cat));

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {projectCategories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ease-fluid active:scale-95",
              cat === c
                ? "border-accent bg-accent text-on-accent"
                : "border-line text-ink/65 hover:border-ink/30 hover:text-ink",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={p} priority={i < 3} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
