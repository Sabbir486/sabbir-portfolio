"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { education } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { TimelineCard } from "./TimelineCard";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
/** Hydration-safe: matches the prerendered HTML first, then re-renders with the real preference. */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

/** Vertical offset of a node's centre from the top of its card. */
const NODE_OFFSET = 30;

/**
 * Academic Qualification timeline with a scroll-linked indicator: a progress line
 * fills down the track and a glowing ball glides from one degree node to the next,
 * tracking a reading line at 55% of the viewport height. With reduced motion the
 * track is static and every node is shown in place.
 */
export function EducationTimeline() {
  const reduceMotion = usePrefersReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const nodesRef = useRef<number[]>([]);
  const [nodes, setNodes] = useState<number[]>([]);
  const [active, setActive] = useState(0);

  // Node positions (px from the top of the list), kept current on resize / reflow.
  const startY = useMotionValue(0);
  const endY = useMotionValue(0);
  const listHeight = useMotionValue(0);

  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const ys = Array.from(list.children, (li) => (li as HTMLElement).offsetTop + NODE_OFFSET);
    nodesRef.current = ys;
    startY.set(ys[0] ?? 0);
    endY.set(ys[ys.length - 1] ?? 0);
    listHeight.set(list.offsetHeight);
    setNodes((prev) => (prev.length === ys.length && prev.every((v, i) => v === ys[i]) ? prev : ys));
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

  // Ball position follows the reading line, clamped between the first and last node.
  const ballY = useTransform(() => {
    const y = smooth.get() * listHeight.get();
    return Math.min(Math.max(y, startY.get()), endY.get());
  });
  // Progress line spans first→last node and is revealed with scaleY (GPU-friendly).
  const fill = useTransform(() => {
    const span = endY.get() - startY.get();
    return span > 0 ? (ballY.get() - startY.get()) / span : 0;
  });
  const fillHeight = useTransform(() => endY.get() - startY.get());

  useMotionValueEvent(ballY, "change", (y) => {
    const ys = nodesRef.current;
    let idx = 0;
    for (let i = 0; i < ys.length; i++) if (y >= ys[i] - 8) idx = i;
    setActive(idx);
  });

  const animated = !reduceMotion;

  return (
    <div className="relative max-w-4xl">
      {/* Track layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-6">
        {nodes.length > 0 && (
          <>
            <motion.div
              className="absolute left-[11px] w-0.5 rounded-full bg-line"
              style={{ top: startY, height: fillHeight }}
            />
            {animated && (
              <motion.div
                className="absolute left-[11px] w-0.5 origin-top rounded-full bg-gradient-to-b from-accent to-teal"
                style={{ top: startY, height: fillHeight, scaleY: fill }}
              />
            )}
            {nodes.map((y, i) => {
              const reached = animated ? i <= active : i === 0;
              return (
                <span
                  key={i}
                  className={`absolute left-[6px] size-3 -translate-y-1/2 rounded-full border-2 border-bg transition-colors duration-300 ${
                    reached ? "bg-accent" : "bg-line"
                  }`}
                  style={{ top: y }}
                />
              );
            })}
            {animated && (
              <motion.span
                className="absolute left-0 top-0 -mt-3 size-6 rounded-full"
                style={{ y: ballY }}
              >
                <span className="absolute inset-0 rounded-full bg-accent/20 blur-[6px]" />
                <span className="absolute inset-0 rounded-full ring-4 ring-accent/25" />
                <span className="absolute inset-[5px] rounded-full border-2 border-surface bg-accent shadow-[0_0_14px_var(--accent)]" />
              </motion.span>
            )}
          </>
        )}
      </div>

      <ol ref={listRef} className="space-y-5 pl-10 sm:pl-12">
        {education.map((item, i) => (
          <li key={item.degree} aria-current={animated && i === active ? "step" : undefined}>
            <Reveal delay={i * 0.06}>
              <TimelineCard
                title={item.degree}
                org={item.institution}
                period={item.period}
                current={item.current}
                highlighted={animated && i === active}
              >
                {(item.detail || item.score) && (
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                    {item.detail && <span>{item.detail}</span>}
                    {item.score && (
                      <span className="font-mono text-xs font-medium text-fg sm:text-sm">{item.score}</span>
                    )}
                  </div>
                )}
              </TimelineCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
