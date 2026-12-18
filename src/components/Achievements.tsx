import { ArrowRight, Award, BadgeCheck, Trophy, type LucideIcon } from "lucide-react";
import { achievements, isPlaceholder, type AchievementCategory } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons: Record<AchievementCategory, LucideIcon> = {
  Award: Award,
  Certification: BadgeCheck,
  Competition: Trophy,
};

/** Certifications use the teal accent; awards and competitions use cobalt. */
const tints: Record<AchievementCategory, string> = {
  Award: "bg-accent/10 text-accent",
  Certification: "bg-teal/10 text-teal-text",
  Competition: "bg-accent/10 text-accent",
};

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="achievements-title" eyebrow="Honors & Certifications" title="Achievements" />
        <ul className="grid gap-5 md:grid-cols-2">
          {achievements.map((item, i) => {
            const Icon = icons[item.category];
            const hasLink = !isPlaceholder(item.credentialUrl);
            return (
              <li key={`${item.title}-${item.issuer}`} className="flex">
                <Reveal delay={i * 0.06} className="flex w-full">
                  <article className="flex w-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-card transition hover:-translate-y-0.5 hover:border-accent/40">
                    <div className="flex items-start justify-between gap-3">
                      <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tints[item.category]}`}>
                        <Icon size={19} aria-hidden="true" />
                      </span>
                      <div className="flex flex-wrap items-center justify-end gap-2">
                        <span className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                          {item.category}
                        </span>
                        <span className="font-mono text-xs text-muted">{item.date}</span>
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold leading-snug text-fg">{item.title}</h3>
                    <p className="mt-1 text-sm font-medium text-accent">{item.issuer}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>

                    {hasLink && (
                      <div className="mt-auto pt-5">
                        <a
                          href={item.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View credential: ${item.title}`}
                          className="group/link -ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-accent transition hover:text-fg"
                        >
                          View Credential
                          <ArrowRight
                            size={15}
                            aria-hidden="true"
                            className="transition-transform group-hover/link:translate-x-0.5"
                          />
                        </a>
                      </div>
                    )}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
