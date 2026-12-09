"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, FolderGit2, Sparkles } from "lucide-react";
import { useState } from "react";
import { projectCategories, projects, type ProjectFilter } from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";
import { LinkOrPlaceholder } from "./LinkOrPlaceholder";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="projects-title"
          eyebrow="Featured Projects"
          title="Software & data engineering work"
          description="Full-stack applications and database systems, built with clean architecture and production-minded UI."
        />

        <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
          {projectCategories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={isActive}
                className={`relative min-h-11 shrink-0 rounded-xl px-4 text-sm font-medium transition-colors ${
                  isActive ? "text-accent-fg" : "border border-line bg-surface text-muted hover:text-fg"
                }`}
              >
                {isActive && (
                  <motion.span layoutId="project-filter" className="absolute inset-0 rounded-xl bg-accent" transition={{ duration: 0.25 }} />
                )}
                <span className="relative">{cat}</span>
              </button>
            );
          })}
        </div>

        <motion.ul layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="flex"
              >
                <article className="group flex w-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-card transition hover:-translate-y-0.5 hover:border-accent/40">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <FolderGit2 size={19} aria-hidden="true" />
                    </span>
                    <span className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-fg">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>

                  <ul className="mt-4 space-y-1.5">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-sm text-fg">
                        <Sparkles size={13} aria-hidden="true" className="shrink-0 text-teal" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <li key={t} className="rounded-md bg-subtle px-2 py-1 font-mono text-[11px] text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex gap-2 pt-6">
                    <LinkOrPlaceholder
                      href={project.githubUrl}
                      label={`${project.title} source code on GitHub`}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-line px-3 text-sm font-semibold text-fg transition hover:border-accent/50 hover:text-accent"
                    >
                      <GithubIcon size={16} />
                      GitHub
                    </LinkOrPlaceholder>
                    {project.demoUrl !== undefined && (
                      <LinkOrPlaceholder
                        href={project.demoUrl}
                        label={`${project.title} live demo`}
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-3 text-sm font-semibold text-accent-fg transition hover:opacity-90"
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                        Live Demo
                      </LinkOrPlaceholder>
                    )}
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
