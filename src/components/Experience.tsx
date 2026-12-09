import { Briefcase, GraduationCap, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { education, experience } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function Column({ title, icon: Icon, children }: { title: string; icon: LucideIcon; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <h3 className="mb-6 flex items-center gap-3 font-display text-lg font-bold text-fg">
        <span className="flex size-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
          <Icon size={18} aria-hidden="true" />
        </span>
        {title}
      </h3>
      <ol className="relative space-y-5 border-l border-line pl-6 sm:pl-8">{children}</ol>
    </div>
  );
}

function TimelineItem({
  title,
  org,
  period,
  current,
  delay,
  children,
}: {
  title: string;
  org: string;
  period: string;
  current?: boolean;
  delay: number;
  children?: ReactNode;
}) {
  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className={`absolute -left-[31px] top-6 size-3 rounded-full border-2 border-bg ring-2 sm:-left-[39px] ${
          current ? "bg-teal ring-teal/30" : "bg-line ring-line"
        }`}
      />
      <Reveal delay={delay}>
        <div className="rounded-2xl border border-line bg-surface p-5 shadow-card transition hover:border-accent/30 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-md px-2 py-0.5 font-mono text-xs ${
                current ? "bg-teal/10 font-medium text-teal-text" : "bg-subtle text-muted"
              }`}
            >
              {period}
            </span>
          </div>
          <p className="mt-3 font-display text-base font-bold leading-snug text-fg sm:text-lg">{title}</p>
          <p className="mt-1 text-sm font-medium text-accent">{org}</p>
          {children}
        </div>
      </Reveal>
    </li>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-20 border-y border-line bg-surface/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience & Education"
          title="Research, industry & academic path"
        />
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-12">
          <Column title="Work & Research Experience" icon={Briefcase}>
            {experience.map((item, i) => (
              <TimelineItem
                key={item.role + item.organization}
                title={item.role}
                org={item.organization}
                period={item.period}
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
          </Column>

          <Column title="Academic Qualification" icon={GraduationCap}>
            {education.map((item, i) => (
              <TimelineItem
                key={item.degree}
                title={item.degree}
                org={item.institution}
                period={item.period}
                current={item.current}
                delay={i * 0.06}
              >
                {(item.detail || item.score) && (
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                    {item.detail && <span>{item.detail}</span>}
                    {item.score && <span className="font-mono text-xs font-medium text-fg sm:text-sm">{item.score}</span>}
                  </div>
                )}
              </TimelineItem>
            ))}
          </Column>
        </div>
      </div>
    </section>
  );
}
