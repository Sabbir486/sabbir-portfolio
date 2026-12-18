"use client";

import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Award, GraduationCap, MapPin } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { education, withBasePath, type EducationItem } from "@/data/portfolio";
import { Reveal } from "./Reveal";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
/** Hydration-safe: matches the prerendered HTML first, then re-renders with the real preference. */
function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED_QUERY).matches, () => false);
}

/** Node box: 44px tall, flush with the top of its card → centre at 22px. */
const NODE_CENTER = 22;

function NodeBox({ item, active }: { item: EducationItem; active: boolean }) {
  // Opaque surface underneath so the track never shows through the translucent tint.
  const tint = item.current
    ? "border-teal/50 text-teal before:bg-teal/10"
    : "border-accent/50 text-accent before:bg-accent/10";
  return (
    <div
      aria-hidden="true"
      className={`relative z-10 flex size-11 items-center justify-center self-start overflow-hidden rounded-xl border bg-surface shadow-card transition-colors duration-300 before:absolute before:inset-0 before:transition-colors before:duration-300 ${
        active ? tint : "border-line text-muted"
      }`}
    >
      {item.logoUrl ? (
        <Image src={withBasePath(item.logoUrl)} alt="" width={28} height={28} className="relative size-7 object-contain" />
      ) : (
        <GraduationCap size={20} className="relative" />
      )}
    </div>
  );
}

function DegreeCard({ item, active }: { item: EducationItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const drawerId = useId();
  const { details } = item;

  return (
    <article
      className={`rounded-2xl border bg-surface shadow-card transition-colors duration-300 ${
        active ? "border-accent/40" : "border-line"
      }`}
    >
      <div className="p-5 sm:p-7">
        {/* Top row */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-muted">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className={`size-2 rounded-full ${item.current ? "bg-teal" : "bg-accent"}`} />
              {item.period}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin size={12} aria-hidden="true" />
              {item.location}
            </span>
          </div>
          <span
            className={`rounded-full border px-3 py-1 font-mono text-xs font-medium ${
              item.current ? "border-teal/30 bg-teal/10 text-teal-text" : "border-accent/20 bg-accent/5 text-accent"
            }`}
          >
            {item.badge}
          </span>
        </div>

        {/* Body */}
        <h3 className="mt-5 font-display text-lg font-bold leading-snug tracking-tight text-fg sm:text-xl">
          {item.institution}
        </h3>
        <p className="mt-1.5 text-sm font-semibold text-accent sm:text-base">{item.degree}</p>
        {item.subtitle && <p className="mt-2 font-mono text-xs leading-relaxed text-muted">{item.subtitle}</p>}
      </div>

      {/* Footer */}
      {(item.highlight || details) && (
        <div className="flex flex-col items-start gap-1 border-t border-line px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-7">
          {item.highlight ? (
            <p className="inline-flex items-center gap-2 text-sm text-fg">
              <Award size={16} aria-hidden="true" className="shrink-0 text-teal" />
              {item.highlight}
            </p>
          ) : (
            <span className="hidden sm:block" />
          )}
          {details && (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={drawerId}
              className="-ml-2 inline-flex min-h-11 sm:-mr-2 sm:ml-0 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-accent transition hover:bg-accent/5"
            >
              Academic Details
              <ArrowRight
                size={15}
                aria-hidden="true"
                className={`transition-transform duration-200 ${open ? "rotate-90" : ""}`}
              />
            </button>
          )}
        </div>
      )}

      {/* Details drawer */}
      <AnimatePresence initial={false}>
        {details && open && (
          <motion.div
            id={drawerId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-4 border-t border-line bg-subtle/60 px-5 py-5 sm:px-7">
              {details.focus && (
                <div>
                  <p className="font-mono text-xs font-medium text-muted">Major Focus</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg">{details.focus}</p>
                </div>
              )}
              {details.coursework && (
                <div>
                  <p className="font-mono text-xs font-medium text-muted">Relevant Coursework</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {details.coursework.map((c) => (
                      <li key={c} className="rounded-lg border border-line bg-surface px-2.5 py-1 font-mono text-xs text-fg">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {details.highlights && (
                <div>
                  <p className="font-mono text-xs font-medium text-muted">Academic Highlights</p>
                  <ul className="mt-2 space-y-1.5">
                    {details.highlights.map((h) => (
                      <li key={h} className="flex gap-2 text-sm text-fg">
                        <Award size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-teal" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

/**
 * Academic Qualification timeline. A 2px track runs through the node boxes; a
 * scroll-linked progress fill grows from node to node as a reading line (55% of the
 * viewport) moves through the list, tinting each node box and card it reaches.
 * With reduced motion the track is static and nothing is highlighted.
 */
export function EducationTimeline() {
  const reduceMotion = usePrefersReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const nodesRef = useRef<number[]>([]);
  const [measured, setMeasured] = useState(false);
  const [active, setActive] = useState(0);

  const startY = useMotionValue(0);
  const endY = useMotionValue(0);
  const listHeight = useMotionValue(0);

  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(list.children) as HTMLElement[];
    const last = items[items.length - 1];
    nodesRef.current = items.map((li) => li.offsetTop + NODE_CENTER);
    // Track runs from the top of the first node box to the bottom edge of the last card.
    startY.set(items[0]?.offsetTop ?? 0);
    endY.set(last ? last.offsetTop + last.offsetHeight : 0);
    listHeight.set(list.offsetHeight);
    setMeasured(true);
  }, [startY, endY, listHeight]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    Array.from(list.children).forEach((c) => ro.observe(c));
    return () => ro.disconnect();
  }, [measure]);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 55%", "end 55%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 32, mass: 0.4, restDelta: 0.0005 });

  const headY = useTransform(() => {
    const y = smooth.get() * listHeight.get();
    return Math.min(Math.max(y, startY.get()), endY.get());
  });
  const span = useTransform(() => endY.get() - startY.get());
  const fill = useTransform(() => {
    const s = span.get();
    return s > 0 ? (headY.get() - startY.get()) / s : 0;
  });

  useMotionValueEvent(headY, "change", (y) => {
    const ys = nodesRef.current;
    let idx = 0;
    for (let i = 0; i < ys.length; i++) if (y >= ys[i] - 8) idx = i;
    setActive(idx);
  });

  const animated = !reduceMotion;

  return (
    <div className="relative max-w-5xl">
      {measured && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[21px] w-0.5">
          <motion.div className="absolute inset-x-0 rounded-full bg-line" style={{ top: startY, height: span }} />
          {animated && (
            <motion.div
              className="absolute inset-x-0 origin-top rounded-full bg-gradient-to-b from-teal to-accent"
              style={{ top: startY, height: span, scaleY: fill }}
            />
          )}
        </div>
      )}

      <ol ref={listRef} className="space-y-6">
        {education.map((item, i) => {
          const isActive = animated && i <= active;
          const isCurrent = animated && i === active;
          return (
            <li
              key={item.institution}
              aria-current={isCurrent ? "step" : undefined}
              className="grid grid-cols-[44px_minmax(0,1fr)] gap-3 sm:gap-6"
            >
              <NodeBox item={item} active={isActive} />
              <Reveal delay={i * 0.06} className="min-w-0">
                <DegreeCard item={item} active={isCurrent} />
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
