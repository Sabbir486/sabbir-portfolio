"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Copy, ExternalLink, FileText, Quote } from "lucide-react";
import { useId, useState } from "react";
import { publications, type Publication } from "@/data/portfolio";
import { LinkOrPlaceholder } from "./LinkOrPlaceholder";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Toast } from "./Toast";
import { useCopy } from "./useCopy";

function PublicationCard({ pub }: { pub: Publication }) {
  const { copied, copy } = useCopy();
  const [showBib, setShowBib] = useState(false);
  const bibId = useId();

  return (
    <article className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-accent" />
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-accent px-2.5 py-1 font-mono text-xs font-semibold text-accent-fg">
            <FileText size={13} aria-hidden="true" />
            {pub.venueShort}
          </span>
          <span className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-muted">{pub.date}</span>
          <span className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-muted">Peer-reviewed</span>
        </div>

        <h3 className="mt-5 font-display text-xl font-bold leading-snug tracking-tight text-fg sm:text-2xl">
          {pub.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {pub.authors.map((author, i) => (
            <span key={author}>
              {author === pub.highlightAuthor ? (
                <strong className="font-semibold text-fg underline decoration-accent/50 decoration-2 underline-offset-4">
                  {author}
                </strong>
              ) : (
                author
              )}
              {i < pub.authors.length - 1 && ", "}
            </span>
          ))}
        </p>

        <p className="mt-3 text-sm italic leading-relaxed text-muted">{pub.venueFull}</p>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-fg/90">{pub.summary}</p>

        <ul aria-label="Research impact" className="mt-5 flex flex-wrap gap-2">
          {pub.impact.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-3 py-1 font-mono text-xs font-medium text-teal-text"
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-teal" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={() => copy(pub.bibtex)}
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition ${
              copied ? "bg-teal text-white dark:text-slate-950" : "bg-accent text-accent-fg hover:opacity-90"
            }`}
          >
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copied ? "Copied!" : "Copy BibTeX"}
          </button>
          <LinkOrPlaceholder
            href={pub.paperUrl}
            label={`View paper: ${pub.title} (opens in a new tab)`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 text-sm font-semibold text-fg transition hover:border-accent/50 hover:text-accent"
          >
            <ExternalLink size={16} aria-hidden="true" />
            View Paper
          </LinkOrPlaceholder>
          <button
            type="button"
            onClick={() => setShowBib((v) => !v)}
            aria-expanded={showBib}
            aria-controls={bibId}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium text-muted transition hover:text-fg"
          >
            <Quote size={15} aria-hidden="true" />
            {showBib ? "Hide citation" : "Show citation"}
            <ChevronDown size={15} aria-hidden="true" className={`transition-transform ${showBib ? "rotate-180" : ""}`} />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {showBib && (
            <motion.div
              id={bibId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <pre className="mt-5 overflow-x-auto rounded-xl border border-line bg-subtle p-4 font-mono text-xs leading-relaxed text-fg">
                <code>{pub.bibtex}</code>
              </pre>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Toast show={copied} message="BibTeX copied to clipboard" />
    </article>
  );
}

export function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="research-title"
          eyebrow="Research"
          title="Research & Publications"
          description="Applied machine learning research with reproducible, end-to-end evaluation pipelines."
        />
        <div className="space-y-6">
          {publications.map((pub) => (
            <Reveal key={pub.title}>
              <PublicationCard pub={pub} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
