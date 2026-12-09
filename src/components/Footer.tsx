import { ArrowUp } from "lucide-react";
import { navItems, profile, socials } from "@/data/portfolio";
import { SocialIcon } from "./BrandIcons";
import { LinkOrPlaceholder } from "./LinkOrPlaceholder";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-accent font-display text-sm font-extrabold text-accent-fg">
            {profile.initials}
          </span>
          <div>
            <p className="font-display text-sm font-bold text-fg">{profile.name}</p>
            <p className="font-mono text-xs text-muted">© 2026 {profile.name}</p>
          </div>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-1 gap-y-1">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm text-muted hover:text-accent">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {socials.map((s) => (
            <LinkOrPlaceholder
              key={s.kind}
              href={s.href}
              label={s.label}
              className="inline-flex size-11 items-center justify-center rounded-xl text-muted transition hover:bg-subtle hover:text-accent"
            >
              <SocialIcon kind={s.kind} size={18} />
            </LinkOrPlaceholder>
          ))}
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-2 inline-flex size-11 items-center justify-center rounded-xl border border-line bg-bg text-fg transition hover:border-accent/50 hover:text-accent"
          >
            <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
