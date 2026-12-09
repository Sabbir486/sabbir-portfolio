import { Brain, CodeXml, Database, Wrench, type LucideIcon } from "lucide-react";
import { skills, type SkillIcon } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons: Record<SkillIcon, LucideIcon> = {
  code: CodeXml,
  brain: Brain,
  database: Database,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-20 border-y border-line bg-surface/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="skills-title" eyebrow="Technical Skills" title="Tools I research and build with" />
        <div className="grid gap-5 sm:grid-cols-2">
          {skills.map((group, i) => {
            const Icon = icons[group.icon];
            return (
              <Reveal key={group.title} delay={i * 0.06} className="flex">
                <div className="w-full rounded-2xl border border-line bg-surface p-6 shadow-card">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-base font-bold text-fg">{group.title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-line bg-bg px-3 py-1.5 font-mono text-xs text-fg"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
