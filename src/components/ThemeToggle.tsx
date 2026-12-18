"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const getSnapshot = () => document.documentElement.classList.contains("dark");
/** Matches the prerendered HTML, which defaults to dark (see layout.tsx). */
const getServerSnapshot = () => true;

/** Current theme, kept in sync with the `dark` class on <html> (shared by every switcher). */
export function useIsDark() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function setTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    /* storage unavailable — theme still applies for this visit */
  }
}

export function ThemeToggle() {
  const isDark = useIsDark();
  const toggle = () => setTheme(!isDark);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-surface text-muted transition-colors hover:border-accent/40 hover:text-accent"
    >
      {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  );
}

/** Segmented Dark / Light pill (used in the footer). Dark is the primary theme. */
export function ThemeSwitch() {
  const isDark = useIsDark();
  const options = [
    { dark: true, label: "Dark", Icon: Moon },
    { dark: false, label: "Light", Icon: Sun },
  ];
  return (
    <div role="group" aria-label="Colour theme" className="inline-flex rounded-xl border border-line bg-bg p-1">
      {options.map(({ dark, label, Icon }) => {
        const active = isDark === dark;
        return (
          <button
            key={label}
            type="button"
            onClick={() => setTheme(dark)}
            aria-pressed={active}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
              active ? "bg-accent text-accent-fg shadow-sm" : "text-muted hover:text-fg"
            }`}
          >
            <Icon size={14} aria-hidden="true" />
            {label}
          </button>
        );
      })}
    </div>
  );
}
