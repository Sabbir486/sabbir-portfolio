"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, FolderGit2, Sparkles } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { projectCategories, projects, type ProjectFilter } from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";
import { LinkOrPlaceholder } from "./LinkOrPlaceholder";
import { SectionHeading } from "./SectionHeading";

const TRACK_ID = "projects-track";

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const trackRef = useRef<HTMLUListElement>(null);
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  /** Enable/disable the arrows based on the track's scroll position. */
  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setCanPrev(track.scrollLeft > 2);
    setCanNext(track.scrollLeft < max - 2);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const ro = new ResizeObserver(updateArrows);
    ro.observe(track);
    track.addEventListener("scroll", updateArrows, { passive: true });
    return () => {
      ro.disconnect();
      track.removeEventListener("scroll", updateArrows);
    };
  }, [updateArrows]);

  // Switching tabs resets the carousel back to the first card.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: 0, behavior: "instant" });
    updateArrows();
  }, [filter, updateArrows]);

  /** Step by one card (card width + gap) in the given direction. */
  const step = (dir: -1 | 1) => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: dir * (first.offsetWidth + gap), behavior: reduce ? "instant" : "smooth" });
  };

  const arrowClass =
    "inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-fg shadow-card transition hover:border-accent hover:bg-accent hover:text-accent-fg disabled:cursor-not-allowed disabled:border-line disabled:bg-surface disabled:text-muted disabled:opacity-40 disabled:shadow-none";

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="projects-title"
          eyebrow="Projects"
          title="Featured Projects"
          description="Machine learning, full-stack applications and database systems, built with clean architecture and production-minded UI."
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

        {/* Extra padding (offset by negative margin) keeps card shadows and hover lift from being clipped. */}
        <ul
          ref={trackRef}
          id={TRACK_ID}
          aria-label={`${filter === "All" ? "All" : filter} projects`}
          className="no-scrollbar -mx-2 -my-3 flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain scroll-px-2 px-2 py-3"
        >
          {visible.map((project, i) => (
            <motion.li
              key={`${filter}-${project.title}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(i, 3) * 0.05 }}
              className="flex w-full shrink-0 snap-start md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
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
        </ul>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={!canPrev}
            aria-controls={TRACK_ID}
            aria-label="Previous project"
            className={arrowClass}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={!canNext}
            aria-controls={TRACK_ID}
            aria-label="Next project"
            className={arrowClass}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
