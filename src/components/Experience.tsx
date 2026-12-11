import type { ReactNode } from "react";
import { experience } from "@/data/portfolio";
import { EducationTimeline } from "./EducationTimeline";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { TimelineCard } from "./TimelineCard";

function Timeline({ children }: { children: ReactNode }) {
  return <ol className="relative max-w-4xl space-y-5 pl-6 before:absolute before:bottom-0 before:left-0 before:top-[30px] before:w-px before:bg-line sm:pl-8">{children}</ol>;
}

function TimelineItem({
  delay,
  current,
  ...card
}: {
  title: string;
  org: string;
  period: string;
  location?: string;
  current?: boolean;
  delay: number;
  children?: ReactNode;
}) {
  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className="absolute -left-[31px] top-6 size-3 rounded-full border-2 border-bg bg-teal shadow-[0_0_10px_var(--accent-2)] ring-2 ring-teal/30 sm:-left-[39px]"
      />
      <Reveal delay={delay}>
        <TimelineCard current={current} {...card} />
      </Reveal>
    </li>
  );
}

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="scroll-mt-20 border-y border-line bg-surface/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="education-title" eyebrow="Education" title="Academic Qualification" />
        <EducationTimeline />
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="experience-title" eyebrow="Experience" title="Research & Industry Experience" />
        <Timeline>
          {experience.map((item, i) => (
            <TimelineItem
              key={item.role + item.organization}
              title={item.organization}
              org={item.role}
              period={item.period}
              location={item.location}
              current={item.current}
              delay={i * 0.06}
            >
              <ul className="mt-3 space-y-2">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-muted" />
                    {point}
                  </li>
                ))}
              </ul>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
