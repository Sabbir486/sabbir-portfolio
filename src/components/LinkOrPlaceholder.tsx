import type { ReactNode } from "react";
import { isPlaceholder } from "@/data/portfolio";

interface LinkOrPlaceholderProps {
  href?: string;
  className: string;
  children: ReactNode;
  label?: string;
}

/**
 * Renders a real link when `href` is set, or a muted, non-interactive
 * "coming soon" element while it is still a `#TODO…` placeholder in portfolio.ts.
 */
export function LinkOrPlaceholder({ href, className, children, label }: LinkOrPlaceholderProps) {
  if (isPlaceholder(href)) {
    return (
      <span
        aria-disabled="true"
        aria-label={label ? `${label} (coming soon)` : undefined}
        title="Coming soon"
        className={`${className} cursor-not-allowed opacity-50`}
      >
        {children}
      </span>
    );
  }
  const external = /^https?:\/\//.test(href!);
  return (
    <a
      href={href}
      aria-label={label}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
