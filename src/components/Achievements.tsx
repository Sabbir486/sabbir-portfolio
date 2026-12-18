import { ArrowRight, Award, BadgeCheck, BriefcaseBusiness, FileText, Trophy, type LucideIcon } from "lucide-react";
import { achievements, isPlaceholder, withBasePath, type AchievementCategory } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons: Record<AchievementCategory, LucideIcon> = {
  Publication: FileText,
  Award: Award,
  Competition: Trophy,
  Certification: BadgeCheck,
  Internship: BriefcaseBusiness,
};

/** Certifications and internships use the teal accent; the rest use cobalt. */
const tints: Record<AchievementCategory, string> = {
  Publication: "bg-accent/10 text-accent",
  Award: "bg-accent/10 text-accent",
  Competition: "bg-accent/10 text-accent",
  Certification: "bg-teal/10 text-teal-text",
  Internship: "bg-teal/10 text-teal-text",
};

/** Local files get the base path and are URL-encoded (spaces, brackets); full URLs pass through. */
function credentialHref(url: string) {
  return /^https?:\/\//.test(url) ? url : withBasePath(encodeURI(url));
}

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="achievements-title" eyebrow="Honors & Certifications" title="Achievements" />
        <ul className="grid gap-5 md:grid-cols-2">
          {achievements.map((item, i) => {
            const Icon = icons[item.category];
            const url = item.credentialUrl;
            return (
              <li key={`${item.title}-${item.issuer}`} className="flex">
                <Reveal delay={(i % 2) * 0.06} className="flex w-full">
                  <article className="flex w-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-card transition hover:-translate-y-0.5 hover:border-accent/40">
                    <div className="flex items-start justify-between gap-3">
                      <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tints[item.category]}`}>
                        <Icon size={19} aria-hidden="true" />
                      </span>
                      <div className="flex flex-wrap items-center justify-end gap-x-2 gap-y-1.5">
                        <span className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                          {item.category}
                        </span>
                        <span className="font-mono text-xs text-muted">{item.date}</span>
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold leading-snug text-fg">{item.title}</h3>
                    <p className="mt-1 text-sm font-medium text-accent">{item.issuer}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>

                    {(item.certificateId || !isPlaceholder(url)) && (
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                        {!isPlaceholder(url) && (
                          <a
                            href={credentialHref(url!)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View certificate: ${item.title} (opens in a new tab)`}
                            className="group/link -ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-accent transition hover:text-fg"
                          >
                            View Certificate
                            <ArrowRight
                              size={15}
                              aria-hidden="true"
                              className="transition-transform group-hover/link:translate-x-0.5"
                            />
                          </a>
                        )}
                        {item.certificateId && (
                          <span className="rounded-md border border-line bg-subtle px-2 py-0.5 font-mono text-[11px] text-muted">
                            ID: {item.certificateId}
                          </span>
                        )}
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
