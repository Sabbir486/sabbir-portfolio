"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, profile, withBasePath } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((s) => observer.observe(s));

    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Drawer: close on Escape, close when resized to desktop, lock page scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => {
      if (mq.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const cvHref = withBasePath(profile.cvPath);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? "border-line bg-bg/85 backdrop-blur-md"
          : "border-transparent bg-bg/0"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 md:px-4 lg:px-6"
      >
        <a href="#top" className="flex min-h-11 min-w-11 items-center gap-2.5 rounded-lg" aria-label={`${profile.name} — back to top`}>
          <span className="flex size-9 items-center justify-center rounded-lg bg-accent font-display text-sm font-extrabold tracking-tight text-accent-fg">
            {profile.initials}
          </span>
          <span className="font-display text-base font-bold tracking-tight text-fg md:hidden xl:inline">
            {profile.name}
          </span>
        </a>

        <ul className="hidden items-center md:flex lg:gap-0.5">
          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative inline-flex min-h-11 items-center rounded-lg px-1.5 text-[13px] font-medium transition-colors lg:px-3 lg:text-sm ${
                    isActive ? "text-accent" : "text-muted hover:text-fg"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-1.5 -bottom-px h-0.5 rounded-full bg-accent lg:inset-x-3"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={cvHref}
            download
            title="Download CV"
            className="hidden min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl bg-accent text-sm font-semibold text-accent-fg shadow-sm transition hover:opacity-90 md:inline-flex lg:px-4"
          >
            <Download size={16} aria-hidden="true" />
            <span className="sr-only lg:not-sr-only">Download CV</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-surface text-fg md:hidden"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              className="fixed inset-x-0 bottom-0 top-16 z-40 bg-slate-950/40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              key="drawer"
              id="mobile-menu"
              className="fixed inset-x-0 top-16 z-50 border-b border-line bg-surface px-4 pb-6 pt-2 shadow-card md:hidden"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <ul className="flex flex-col">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active === item.href ? "location" : undefined}
                      className={`flex min-h-12 items-center rounded-lg px-3 text-base font-medium ${
                        active === item.href ? "bg-accent/10 text-accent" : "text-fg hover:bg-subtle"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={cvHref}
                download
                onClick={() => setOpen(false)}
                className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-accent-fg"
              >
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
