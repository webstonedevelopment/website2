"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, PaperPlaneTilt } from "@phosphor-icons/react";
import { services } from "@/lib/services";
import { cn } from "@/lib/utils";

const serviceOptions = services.map((s) => s.name);
const budgetOptions = [
  "Under $3k",
  "$3k to $6k",
  "$6k to $12k",
  "$12k and up",
  "Not sure yet",
];
const timelineOptions = [
  "As soon as possible",
  "1 to 3 months",
  "3 to 6 months",
  "Just exploring",
];
const sourceOptions = [
  "Google search",
  "A referral",
  "Instagram",
  "LinkedIn",
  "Somewhere else",
];

const steps = ["About you", "What you need", "Your business"] as const;

type FormData = {
  name: string;
  business: string;
  email: string;
  website: string;
  services: string[];
  budget: string;
  timeline: string;
  about: string;
  source: string;
  _gotcha: string;
};

const empty: FormData = {
  name: "",
  business: "",
  email: "",
  website: "",
  services: [],
  budget: "",
  timeline: "",
  about: "",
  source: "",
  _gotcha: "",
};

type Status = "idle" | "submitting" | "success" | "error";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function StartForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const reduce = useReducedMotion();

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  }

  function toggleService(name: string) {
    setData((d) => ({
      ...d,
      services: d.services.includes(name)
        ? d.services.filter((s) => s !== name)
        : [...d.services, name],
    }));
    setErrors((e) => ({ ...e, services: "" }));
  }

  function validate(target: number): boolean {
    const e: Record<string, string> = {};
    if (target >= 1) {
      if (!data.name.trim()) e.name = "Your name helps us say hello.";
      if (!data.business.trim()) e.business = "What is the business called?";
      if (!emailRe.test(data.email)) e.email = "We need a valid email to reply.";
    }
    if (target >= 2) {
      if (data.services.length === 0)
        e.services = "Pick at least one thing you need.";
    }
    if (target >= 3) {
      if (data.about.trim().length < 10)
        e.about = "A sentence or two is plenty.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (validate(step + 1)) setStep((s) => Math.min(s + 1, steps.length - 1));
  }
  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function submit() {
    if (!validate(3)) return;
    if (data._gotcha) return; // honeypot tripped, drop silently
    setStatus("submitting");
    try {
      const res = await fetch("/api/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const variants = reduce
    ? {
        initial: {},
        animate: {},
        exit: {},
      }
    : {
        initial: { opacity: 0, x: 24 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -24 },
      };

  if (status === "success") {
    return <SuccessPanel name={data.name} />;
  }

  return (
    <div className="rounded-[1.75rem] border border-line bg-card p-6 shadow-[inset_0_1px_0_rgba(244,243,239,0.04)] sm:p-9">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink/45">
            Step {step + 1} of {steps.length}
          </span>
          <span className="font-display text-sm font-medium text-ink/70">
            {steps[step]}
          </span>
        </div>
        <div className="mt-3 flex gap-1.5">
          {steps.map((s, i) => (
            <div
              key={s}
              className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10"
            >
              <div
                className={cn(
                  "h-full rounded-full bg-accent transition-all duration-500 ease-fluid",
                  i <= step ? "w-full" : "w-0",
                )}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Honeypot (kept off-screen, real users never see it) */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        value={data._gotcha}
        onChange={(e) => set("_gotcha", e.target.value)}
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="relative min-h-[20rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={variants.initial}
            animate={variants.animate}
            exit={variants.exit}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {step === 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Your name"
                  id="name"
                  value={data.name}
                  onChange={(v) => set("name", v)}
                  error={errors.name}
                  placeholder="Alex Morgan"
                  autoFocus
                />
                <Field
                  label="Business name"
                  id="business"
                  value={data.business}
                  onChange={(v) => set("business", v)}
                  error={errors.business}
                  placeholder="North Lane Coffee"
                />
                <Field
                  label="Email"
                  id="email"
                  type="email"
                  value={data.email}
                  onChange={(v) => set("email", v)}
                  error={errors.email}
                  placeholder="you@business.com"
                />
                <Field
                  label="Current website"
                  id="website"
                  value={data.website}
                  onChange={(v) => set("website", v)}
                  optional
                  placeholder="If you have one"
                />
              </div>
            )}

            {step === 1 && (
              <div className="space-y-7">
                <ChipGroup
                  label="What do you need?"
                  hint="Choose as many as apply."
                  options={serviceOptions}
                  selected={data.services}
                  onToggle={toggleService}
                  error={errors.services}
                  multi
                />
                <ChipGroup
                  label="Rough budget"
                  options={budgetOptions}
                  selected={data.budget ? [data.budget] : []}
                  onToggle={(v) => set("budget", v)}
                />
                <ChipGroup
                  label="Timeline"
                  options={timelineOptions}
                  selected={data.timeline ? [data.timeline] : []}
                  onToggle={(v) => set("timeline", v)}
                />
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="about"
                    className="mb-2 block text-sm font-medium text-ink"
                  >
                    Tell us about your business
                  </label>
                  <textarea
                    id="about"
                    value={data.about}
                    onChange={(e) => set("about", e.target.value)}
                    rows={6}
                    placeholder="What you do, who you serve, and what you are hoping to fix or grow. Plain words are perfect."
                    aria-invalid={!!errors.about}
                    className={cn(
                      "w-full resize-none rounded-xl border bg-surface px-4 py-3 text-[15px] text-ink placeholder:text-ink/35 transition-colors focus:outline-none focus-visible:border-accent",
                      errors.about ? "border-red-400/60" : "border-line",
                    )}
                  />
                  {errors.about && <ErrorText>{errors.about}</ErrorText>}
                </div>

                <div>
                  <label
                    htmlFor="source"
                    className="mb-2 block text-sm font-medium text-ink"
                  >
                    How did you find us?{" "}
                    <span className="text-ink/40">(optional)</span>
                  </label>
                  <div className="relative">
                    <select
                      id="source"
                      value={data.source}
                      onChange={(e) => set("source", e.target.value)}
                      className="w-full appearance-none rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink transition-colors focus:outline-none focus-visible:border-accent"
                    >
                      <option value="">Pick one</option>
                      {sourceOptions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                    <ArrowRight
                      weight="bold"
                      className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-ink/40"
                    />
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6">
        <button
          type="button"
          onClick={back}
          disabled={step === 0}
          className={cn(
            "inline-flex items-center gap-2 text-sm font-medium transition-colors",
            step === 0
              ? "cursor-not-allowed text-ink/25"
              : "text-ink/70 hover:text-ink",
          )}
        >
          <ArrowLeft weight="bold" className="h-4 w-4" />
          Back
        </button>

        {step < steps.length - 1 ? (
          <button
            type="button"
            onClick={next}
            className="group inline-flex items-center gap-2.5 rounded-full bg-accent py-2.5 pl-5 pr-2.5 text-sm font-medium text-on-accent transition-[transform,background-color] duration-200 ease-fluid hover:bg-accent-strong active:scale-[0.97]"
          >
            Continue
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-on-accent/10 transition-transform duration-300 ease-fluid group-hover:translate-x-0.5">
              <ArrowRight weight="bold" className="h-4 w-4" />
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={status === "submitting"}
            className="group inline-flex items-center gap-2.5 rounded-full bg-accent py-2.5 pl-5 pr-2.5 text-sm font-medium text-on-accent transition-[transform,background-color] duration-200 ease-fluid hover:bg-accent-strong active:scale-[0.97] disabled:opacity-70"
          >
            {status === "submitting" ? "Sending" : "Send it over"}
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-on-accent/10">
              <PaperPlaneTilt weight="bold" className="h-4 w-4" />
            </span>
          </button>
        )}
      </div>

      {status === "error" && (
        <p className="mt-4 text-sm text-red-400">
          Something went wrong sending that. Please try again, or email us
          directly and we will pick it up.
        </p>
      )}
    </div>
  );
}

/* ----------------------------- field pieces ----------------------------- */

function Field({
  label,
  id,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
  optional,
  autoFocus,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  optional?: boolean;
  autoFocus?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}{" "}
        {optional && <span className="text-ink/40">(optional)</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={cn(
          "w-full rounded-xl border bg-surface px-4 py-3 text-[15px] text-ink placeholder:text-ink/35 transition-colors focus:outline-none focus-visible:border-accent",
          error ? "border-red-400/60" : "border-line",
        )}
      />
      {error && <ErrorText>{error}</ErrorText>}
    </div>
  );
}

function ChipGroup({
  label,
  hint,
  options,
  selected,
  onToggle,
  error,
  multi,
}: {
  label: string;
  hint?: string;
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
  error?: string;
  multi?: boolean;
}) {
  return (
    <fieldset>
      <legend className="mb-1 text-sm font-medium text-ink">{label}</legend>
      {hint && <p className="mb-3 text-xs text-ink/45">{hint}</p>}
      <div className={cn("flex flex-wrap gap-2", !hint && "mt-3")}>
        {options.map((o) => {
          const active = selected.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={active}
              onClick={() => onToggle(o)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition-all duration-200 ease-fluid active:scale-95",
                active
                  ? "border-accent bg-accent/15 text-ink"
                  : "border-line text-ink/65 hover:border-ink/30 hover:text-ink",
              )}
            >
              <span className="inline-flex items-center gap-1.5">
                {multi && active && (
                  <Check weight="bold" className="h-3.5 w-3.5 text-accent" />
                )}
                {o}
              </span>
            </button>
          );
        })}
      </div>
      {error && <ErrorText>{error}</ErrorText>}
    </fieldset>
  );
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return <p className="mt-2 text-xs text-red-400">{children}</p>;
}

function SuccessPanel({ name }: { name: string }) {
  const first = name.trim().split(" ")[0];
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-[1.75rem] border border-line bg-card p-10 text-center sm:p-14"
    >
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-on-accent">
        <Check weight="bold" className="h-7 w-7" />
      </span>
      <h2 className="mt-7 font-display text-3xl font-semibold tracking-tight">
        Got it{first ? `, ${first}` : ""}.
      </h2>
      <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-ink/60">
        Your project is in our inbox. A real person from the studio will read it
        and reply within one business day. No autoresponders, no sales funnel.
      </p>
    </motion.div>
  );
}
