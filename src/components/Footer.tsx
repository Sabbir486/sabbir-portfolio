import { ArrowUp, MapPin } from "lucide-react";
import { footer, profile, socials, withBasePath } from "@/data/portfolio";
import { SocialIcon } from "./BrandIcons";
import { LinkOrPlaceholder } from "./LinkOrPlaceholder";
import { ThemeSwitch } from "./ThemeToggle";

const headingClass = "font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted";
const linkClass = "inline-flex min-h-6 items-center text-sm text-fg/80 transition-colors hover:text-accent";

/** Resolves a footer link: in-page anchors as-is, files under /public with the base path, external URLs in a new tab. */
function linkProps(href: string, download?: boolean) {
  if (/^https?:\/\//.test(href)) return { href, target: "_blank", rel: "noopener noreferrer" };
  if (href.startsWith("#")) return { href };
  return { href: withBasePath(href), ...(download ? { download: true } : {}) };
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 md:py-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
          {/* Identity & socials */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#top" className="inline-flex items-center gap-2.5 rounded-lg" aria-label={`${profile.name} — back to top`}>
              <span className="flex size-9 items-center justify-center rounded-lg bg-accent font-display text-sm font-extrabold tracking-tight text-accent-fg">
                {profile.initials}
              </span>
              <span className="font-display text-base font-bold tracking-tight text-fg">{profile.name}</span>
            </a>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-muted">{footer.tagline}</p>
            <ul className="mt-4 flex gap-2" aria-label="Profiles">
              {socials.map((s) => (
                <li key={s.kind}>
                  <LinkOrPlaceholder
                    href={s.href}
                    label={s.label}
                    className="inline-flex size-[34px] items-center justify-center rounded-lg border border-line bg-bg text-muted transition hover:border-accent/50 hover:bg-accent/10 hover:text-accent"
                  >
                    <SocialIcon kind={s.kind} size={16} />
                  </LinkOrPlaceholder>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore" className={headingClass}>Explore</h2>
            <ul className="mt-2.5 space-y-1.5">
              {footer.explore.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Research & work */}
          <nav aria-labelledby="footer-work">
            <h2 id="footer-work" className={headingClass}>Research &amp; Work</h2>
            <ul className="mt-2.5 space-y-1.5">
              {footer.work.map((item) => (
                <li key={item.label}>
                  <a {...linkProps(item.href, item.download)} className={linkClass}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Availability & theme */}
          <div>
            <h2 className={headingClass}>Availability</h2>
            <p className="mt-3 flex items-center gap-2.5 text-sm font-medium text-fg">
              <span className="relative flex size-2.5" aria-hidden="true">
                <span className="absolute inset-0 animate-ping rounded-full bg-teal opacity-60" />
                <span className="relative size-2.5 rounded-full bg-teal" />
              </span>
              {footer.availability}
            </p>
            <p className="mt-2 flex items-center gap-2 font-mono text-xs text-muted">
              <MapPin size={13} aria-hidden="true" />
              {profile.location}
            </p>
            <div className="mt-4">
              <ThemeSwitch />
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-3 border-t border-line pt-4 text-center lg:flex-row lg:justify-between lg:text-left">
          <p className="font-mono text-xs text-muted">
            © {footer.copyrightYear} {profile.name}. All rights reserved.
          </p>
          <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-4">
            <p className="font-mono text-xs text-muted">{footer.specialties.join(" · ")}</p>
            <a
              href="#top"
              aria-label="Back to top"
              title="Back to top"
              className="inline-flex size-[34px] items-center justify-center rounded-lg border border-line bg-bg text-fg transition hover:border-accent/50 hover:bg-accent/10 hover:text-accent"
            >
              <ArrowUp size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
