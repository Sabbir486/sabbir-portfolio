import { MapPin } from "lucide-react";
import type { ReactNode } from "react";

interface TimelineCardProps {
  title: string;
  org: string;
  period: string;
  location?: string;
  current?: boolean;
  highlighted?: boolean;
  children?: ReactNode;
}

/** Card used by the Education and Experience timelines. */
export function TimelineCard({ title, org, period, location, current, highlighted, children }: TimelineCardProps) {
  return (
    <div
      className={`rounded-2xl border bg-surface p-5 shadow-card transition-colors duration-300 hover:border-accent/30 sm:p-6 ${
        highlighted ? "border-accent/50" : "border-line"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-md px-2 py-0.5 font-mono text-xs ${
            current ? "bg-teal/10 font-medium text-teal-text" : "bg-subtle text-muted"
          }`}
        >
          {period}
        </span>
        {location && (
          <span className="inline-flex items-center gap-1 font-mono text-xs text-muted">
            <MapPin size={12} aria-hidden="true" />
            {location}
          </span>
        )}
      </div>
      <p className="mt-3 font-display text-base font-bold leading-snug text-fg sm:text-lg">{title}</p>
      <p className="mt-1 text-sm font-medium text-accent">{org}</p>
      {children}
    </div>
  );
}
