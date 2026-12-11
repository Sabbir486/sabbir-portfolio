"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, CircleAlert, CircleCheckBig, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { contactPurposes, profile, socials, type ContactPurpose } from "@/data/portfolio";
import { SocialIcon } from "./BrandIcons";
import { LinkOrPlaceholder } from "./LinkOrPlaceholder";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Toast } from "./Toast";
import { useCopy } from "./useCopy";

interface FormState {
  name: string;
  email: string;
  purpose: ContactPurpose;
  message: string;
}
type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = { name: "", email: "", purpose: "Research Collaboration", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: FormState): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 10) e.message = "Please write a message of at least 10 characters.";
  return e;
}

function buildMailto(v: FormState) {
  const subject = `[${v.purpose}] Message from ${v.name.trim()}`;
  const body = `${v.message.trim()}\n\n— ${v.name.trim()}\n${v.email.trim()}`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const inputBase =
  "mt-1.5 block w-full rounded-xl border bg-bg px-3.5 py-3 text-base text-fg placeholder:text-muted/70 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 sm:text-sm";

export function Contact() {
  const { copied, copy } = useCopy();
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<FormState | null>(null);
  const uid = useId();

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof FormState)[])[0];
    if (firstInvalid) {
      document.getElementById(`${uid}-${firstInvalid}`)?.focus();
      return;
    }
    // Static site: hand the composed message to the visitor's email client.
    window.location.href = buildMailto(values);
    setSent(values);
    setValues(EMPTY);
  };

  const fieldProps = (key: keyof FormState) => ({
    id: `${uid}-${key}`,
    name: key,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${uid}-${key}-error` : undefined,
  });

  const errorText = (key: keyof FormState) =>
    errors[key] ? (
      <p id={`${uid}-${key}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600 dark:text-red-400">
        <CircleAlert size={14} aria-hidden="true" />
        {errors[key]}
      </p>
    ) : null;

  const border = (key: keyof FormState) => (errors[key] ? "border-red-500" : "border-line");

  const details = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          title="Get In Touch"
          description="Open to research collaborations, graduate research opportunities, and AI/ML or data science roles."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="min-w-0">
            <div className="h-full rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
              <h3 className="font-display text-lg font-bold text-fg">Direct Contact</h3>
              <dl className="mt-6 space-y-5">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{label}</dt>
                      <dd className="break-all text-sm font-semibold text-fg sm:break-words">
                        {href ? (
                          <a href={href} className="inline-flex min-h-11 items-center hover:text-accent">
                            {value}
                          </a>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
              <button
                type="button"
                onClick={() => copy(profile.email)}
                className={`mt-8 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition sm:w-auto ${
                  copied ? "bg-teal text-white dark:text-slate-950" : "border border-line bg-bg text-fg hover:border-accent/50 hover:text-accent"
                }`}
              >
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                {copied ? "Copied!" : "Copy Email"}
              </button>
              <Toast show={copied} message="Email address copied" />
              <div className="mt-8 border-t border-line pt-6">
                <p className="text-sm font-medium text-fg">Find Me Online</p>
                <ul aria-label="Profiles" className="mt-3 flex flex-wrap gap-2">
                  {socials.map((s) => (
                    <li key={s.kind}>
                      <LinkOrPlaceholder
                        href={s.href}
                        label={s.label}
                        className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-bg text-muted transition hover:border-accent/50 hover:text-accent"
                      >
                        <SocialIcon kind={s.kind} size={18} />
                      </LinkOrPlaceholder>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0">
            <div className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                {sent ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    role="status"
                    className="flex min-h-[22rem] flex-col items-center justify-center text-center"
                  >
                    <span className="flex size-14 items-center justify-center rounded-full bg-teal/10 text-teal">
                      <CircleCheckBig size={28} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-fg">Thanks, {sent.name.trim().split(" ")[0]}!</h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                      Your message is ready in your email app — just press send. If nothing opened, you can write to{" "}
                      <a href={buildMailto(sent)} className="font-medium text-accent underline underline-offset-4">
                        {profile.email}
                      </a>{" "}
                      directly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(null)}
                      className="mt-6 min-h-11 rounded-xl border border-line px-4 text-sm font-semibold text-fg hover:border-accent/50 hover:text-accent"
                    >
                      Write another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    onSubmit={onSubmit}
                    noValidate
                    aria-label="Contact form"
                    className="grid gap-5 sm:grid-cols-2"
                  >
                    <div>
                      <label htmlFor={`${uid}-name`} className="text-sm font-medium text-fg">Name</label>
                      <input {...fieldProps("name")} type="text" autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)} placeholder="Your full name" className={`${inputBase} ${border("name")}`} />
                      {errorText("name")}
                    </div>
                    <div>
                      <label htmlFor={`${uid}-email`} className="text-sm font-medium text-fg">Email</label>
                      <input {...fieldProps("email")} type="email" autoComplete="email" inputMode="email" value={values.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" className={`${inputBase} ${border("email")}`} />
                      {errorText("email")}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor={`${uid}-purpose`} className="text-sm font-medium text-fg">Purpose</label>
                      <select {...fieldProps("purpose")} value={values.purpose} onChange={(e) => set("purpose", e.target.value as ContactPurpose)} className={`${inputBase} ${border("purpose")}`}>
                        {contactPurposes.map((p) => (
                          <option key={p} value={p}>{p}</option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor={`${uid}-message`} className="text-sm font-medium text-fg">Message</label>
                      <textarea {...fieldProps("message")} rows={5} value={values.message} onChange={(e) => set("message", e.target.value)} placeholder="Tell me about the project, role or idea…" className={`${inputBase} resize-y ${border("message")}`} />
                      {errorText("message")}
                    </div>
                    <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-muted">Opens your email app with the message pre-filled.</p>
                      <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 text-sm font-semibold text-accent-fg shadow-sm transition hover:opacity-90">
                        <Send size={16} aria-hidden="true" />
                        Send Message
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
