"use client";

import { motion } from "framer-motion";
import { ArrowRight, Award, Building2, Download, GraduationCap, MapPin } from "lucide-react";
import { profile, snapshot, socials, withBasePath } from "@/data/portfolio";
import { SocialIcon } from "./BrandIcons";
import { LinkOrPlaceholder } from "./LinkOrPlaceholder";
import { ProfilePhoto } from "./ProfilePhoto";

const snapshotIcons = [Building2, Award, GraduationCap, MapPin];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  return (
    <section
      id="about"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:pb-28 lg:pt-24">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="min-w-0"
        >
          <motion.p variants={fadeUp} className="mb-4 font-mono text-sm font-medium tracking-wide text-accent">
            About Me
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-3.5 py-1.5 text-xs font-medium text-teal-text sm:text-sm"
          >
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-teal" />
            </span>
            <span>{profile.status}</span>
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={fadeUp}
            className="mt-6 font-display text-4xl font-extrabold tracking-tight text-fg sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-4 font-display text-lg font-semibold leading-snug text-accent sm:text-xl"
          >
            {profile.headline}
          </motion.p>
          <motion.p variants={fadeUp} className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.bio}
          </motion.p>

          <motion.ul variants={fadeUp} aria-label="Research interests" className="mt-6 flex flex-wrap gap-2">
            {profile.interests.map((interest) => (
              <li
                key={interest}
                className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted"
              >
                {interest}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#research"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-fg shadow-sm transition hover:opacity-90"
            >
              Explore Publications
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href={withBasePath(profile.cvPath)}
              download
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-5 text-sm font-semibold text-fg transition hover:border-accent/50 hover:text-accent"
            >
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
            <ul aria-label="Profiles" className="flex items-center gap-2 sm:ml-1">
              {socials.map((s) => (
                <li key={s.kind}>
                  <LinkOrPlaceholder
                    href={s.href}
                    label={s.label}
                    className="inline-flex size-12 items-center justify-center rounded-xl border border-line bg-surface text-muted transition hover:border-accent/50 hover:text-accent"
                  >
                    <SocialIcon kind={s.kind} size={19} />
                  </LinkOrPlaceholder>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <motion.aside
          aria-label="Research and engineering snapshot"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8"
        >
          <div className="flex items-center gap-5">
            <ProfilePhoto className="size-24 sm:size-28" />
            <div className="min-w-0">
              <p className="font-display text-lg font-bold leading-tight text-fg">{profile.name}</p>
              <p className="mt-1 text-sm text-muted">Artificial Intelligence - Machine Learning - Deep Learning</p>
            </div>
          </div>
          <dl className="mt-6 divide-y divide-line">
            {snapshot.map((item, i) => {
              const Icon = snapshotIcons[i % snapshotIcons.length];
              return (
                <div key={item.label} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{item.label}</dt>
                    <dd className="mt-1 text-sm font-semibold text-fg">{item.value}</dd>
                    {item.detail && <dd className="text-sm text-muted">{item.detail}</dd>}
                  </div>
                </div>
              );
            })}
          </dl>
        </motion.aside>
      </div>
    </section>
  );
}
