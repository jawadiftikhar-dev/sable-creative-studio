"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, ChevronDown, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const interests = [
  "Brand strategy",
  "Visual identity",
  "Digital product",
  "Website",
  "Motion & content",
  "Growth & launch",
  "A focused sprint",
  "A studio project",
  "An embedded partnership",
  "Not sure yet",
];

const budgets = [
  "Rs 150,000 – Rs 350,000",
  "Rs 350,000 – Rs 550,000",
  "Rs 550,000 – Rs 750,000",
  "Rs 750,000 – Rs 950,000",
  "Not sure yet",
];

const timelines = ["As soon as possible", "In 1–3 months", "In 3–6 months", "Just exploring"];

type FormValues = {
  name: string;
  email: string;
  company: string;
  role: string;
  interest: string;
  budget: string;
  timeline: string;
  details: string;
  sector: string;
  referral: string;
  consent: boolean;
  website: string;
};

type Errors = Partial<Record<keyof FormValues, string>>;

const steps = [
  { number: "01", label: "About you" },
  { number: "02", label: "The shape" },
  { number: "03", label: "The substance" },
];

const interestMap: Record<string, string> = {
  sprint: "A focused sprint",
  "studio-project": "A studio project",
  "embedded-partner": "An embedded partnership",
};

export function ContactFormWithInterest() {
  const searchParams = useSearchParams();
  const rawInterest = searchParams.get("interest") ?? "";
  const initialInterest = interestMap[rawInterest] ?? rawInterest;
  return <ContactForm initialInterest={initialInterest} />;
}

export function ContactForm({ initialInterest = "" }: { initialInterest?: string }) {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    company: "",
    role: "",
    interest: interests.includes(initialInterest) ? initialInterest : "",
    budget: "",
    timeline: "",
    details: "",
    sector: "",
    referral: "",
    consent: false,
    website: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validateStep(current: number) {
    const next: Errors = {};
    if (current === 1) {
      if (values.name.trim().length < 2) next.name = "Please tell us your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
        next.email = "Enter a valid email address.";
    }
    if (current === 2) {
      if (!values.interest) next.interest = "Choose the closest fit, even if it is 'not sure'.";
      if (!values.budget) next.budget = "A range helps us suggest the right shape.";
      if (!values.timeline) next.timeline = "When would you like to start?";
    }
    if (current === 3) {
      if (values.details.trim().length < 40)
        next.details = "A little more context, please – at least 40 characters.";
      if (!values.consent) next.consent = "Please agree so we can respond.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function nextStep() {
    if (validateStep(step)) setStep((current) => Math.min(current + 1, 3));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < 3) {
      nextStep();
      return;
    }
    if (!validateStep(3)) return;

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      const subject = encodeURIComponent(`Project enquiry – ${values.interest || "Sable"}`);
      const body = encodeURIComponent(
        [
          `Name: ${values.name}`,
          `Email: ${values.email}`,
          `Company: ${values.company || "–"}`,
          `Role: ${values.role || "–"}`,
          `Interest: ${values.interest}`,
          `Budget: ${values.budget}`,
          `Timeline: ${values.timeline}`,
          `Sector: ${values.sector || "–"}`,
          "",
          values.details,
        ].join("\n"),
      );
      window.location.href = `mailto:${siteConfig.author.email}?subject=${subject}&body=${body}`;
      toast({
        title: "Opening your email app",
        description:
          "This GitHub Pages demo is static, so the enquiry is sent from your email app.",
        variant: "info",
      });
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Contact request failed");
      setSubmitted(true);
      toast({
        title: "Message sent",
        description: "We will reply within one to two working days.",
        variant: "success",
      });
    } catch {
      toast({
        title: "Could not send the message",
        description: "Please try again, or email hello@sable.studio directly.",
        variant: "error",
      });
    } finally {
      setPending(false);
    }
  }

  if (submitted) {
    return (
      <div className="border border-line bg-surface p-8 sm:p-12">
        <span className="grid size-14 place-items-center rounded-full bg-electric text-white">
          <Check size={22} />
        </span>
        <p className="eyebrow mt-8">Message received</p>
        <h2 className="display mt-5 text-[clamp(2.5rem,5vw,4.5rem)]">
          Thank you,
          <br />
          {values.name.split(" ")[0]}.
        </h2>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
          Your note is with the studio. We read every enquiry ourselves and will reply within one to
          two working days. If it is urgent, write to{" "}
          <a href="mailto:hello@sable.studio" className="text-ink underline underline-offset-2">
            hello@sable.studio
          </a>
          .
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/portfolio"
            className="bg-ink px-4 py-3 text-[0.62rem] font-semibold tracking-[0.1em] text-paper uppercase transition-colors hover:bg-electric hover:text-white"
          >
            Look at the work
          </Link>
          <Link
            href="/"
            className="border border-line px-4 py-3 text-[0.62rem] font-semibold tracking-[0.1em] uppercase transition-colors hover:border-ink"
          >
            Back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-line bg-surface">
      <div className="border-b border-line p-5 sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <p className="eyebrow">Project enquiry</p>
          <p className="text-[0.58rem] tracking-[0.08em] text-muted uppercase">
            Step {step} of 3
          </p>
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          Step {step} of 3: {steps[step - 1].label}
        </p>
        <div className="mt-5 grid grid-cols-3 gap-2" aria-label="Form progress">
          {steps.map((item, index) => {
            const current = index + 1;
            return (
              <div key={item.number}>
                <div
                  className={cn(
                    "h-1 w-full transition-colors",
                    current <= step ? "bg-electric" : "bg-line",
                  )}
                />
                <p
                  className={cn(
                    "mt-2 text-[0.55rem] tracking-[0.07em] uppercase",
                    current === step ? "text-ink" : "text-muted",
                  )}
                  aria-current={current === step ? "step" : undefined}
                >
                  {item.number} · {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-5 sm:p-7">
        <div className="hidden">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => update("website", event.target.value)}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 1 ? (
              <div>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">First, the human bits.</h2>
                <p className="mt-2 text-sm text-muted">So we know who we are talking with.</p>
                <div className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
                      Your name *
                    </label>
                    <input
                      id="contact-name"
                      value={values.name}
                      onChange={(event) => update("name", event.target.value)}
                      autoComplete="name"
                      className="field"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                    />
                    {errors.name ? <p id="contact-name-error" className="mt-1 text-[0.65rem] text-red-500">{errors.name}</p> : null}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
                      Work email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(event) => update("email", event.target.value)}
                      autoComplete="email"
                      className="field"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                    />
                    {errors.email ? <p id="contact-email-error" className="mt-1 text-[0.65rem] text-red-500">{errors.email}</p> : null}
                  </div>
                  <div>
                    <label htmlFor="contact-company" className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
                      Company / organisation
                    </label>
                    <input
                      id="contact-company"
                      value={values.company}
                      onChange={(event) => update("company", event.target.value)}
                      autoComplete="organization"
                      className="field"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-role" className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
                      Your role
                    </label>
                    <input
                      id="contact-role"
                      value={values.role}
                      onChange={(event) => update("role", event.target.value)}
                      autoComplete="organization-title"
                      className="field"
                    />
                  </div>
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">Give it a shape.</h2>
                <p className="mt-2 text-sm text-muted">
                  Approximate is fine. It helps us bring the right people to the first call.
                </p>
                <div className="mt-7 space-y-6">
                  <div>
                    <label htmlFor="contact-interest" className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
                      What do you need? *
                    </label>
                    <div className="relative">
                      <select
                        id="contact-interest"
                        value={values.interest}
                        onChange={(event) => update("interest", event.target.value)}
                        className="field appearance-none pr-8"
                        aria-invalid={Boolean(errors.interest)}
                      >
                        <option value="">Choose the closest fit</option>
                        {interests.map((interest) => (
                          <option key={interest} value={interest}>{interest}</option>
                        ))}
                      </select>
                      <ChevronDown size={15} className="pointer-events-none absolute right-1 bottom-4 text-muted" />
                    </div>
                    {errors.interest ? <p className="mt-1 text-[0.65rem] text-red-500">{errors.interest}</p> : null}
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-budget" className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
                        Budget range *
                      </label>
                      <div className="relative">
                        <select
                          id="contact-budget"
                          value={values.budget}
                          onChange={(event) => update("budget", event.target.value)}
                          className="field appearance-none pr-8"
                          aria-invalid={Boolean(errors.budget)}
                        >
                          <option value="">Select a range</option>
                          {budgets.map((budget) => (
                            <option key={budget} value={budget}>{budget}</option>
                          ))}
                        </select>
                        <ChevronDown size={15} className="pointer-events-none absolute right-1 bottom-4 text-muted" />
                      </div>
                      {errors.budget ? <p className="mt-1 text-[0.65rem] text-red-500">{errors.budget}</p> : null}
                    </div>
                    <div>
                      <label htmlFor="contact-timeline" className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
                        Timing *
                      </label>
                      <div className="relative">
                        <select
                          id="contact-timeline"
                          value={values.timeline}
                          onChange={(event) => update("timeline", event.target.value)}
                          className="field appearance-none pr-8"
                          aria-invalid={Boolean(errors.timeline)}
                        >
                          <option value="">When do you need it?</option>
                          {timelines.map((timeline) => (
                            <option key={timeline} value={timeline}>{timeline}</option>
                          ))}
                        </select>
                        <ChevronDown size={15} className="pointer-events-none absolute right-1 bottom-4 text-muted" />
                      </div>
                      {errors.timeline ? <p className="mt-1 text-[0.65rem] text-red-500">{errors.timeline}</p> : null}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-sector" className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
                      Sector
                    </label>
                    <input
                      id="contact-sector"
                      value={values.sector}
                      onChange={(event) => update("sector", event.target.value)}
                      placeholder="e.g. fintech, culture, health"
                      className="field"
                    />
                  </div>
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">Now the substance.</h2>
                <p className="mt-2 text-sm text-muted">
                  The messy version is more useful than a polished one.
                </p>
                <div className="mt-7">
                  <label htmlFor="contact-details" className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
                    What are you working on? *
                  </label>
                  <textarea
                    id="contact-details"
                    rows={7}
                    value={values.details}
                    onChange={(event) => update("details", event.target.value)}
                    placeholder="The problem, the context, what you have tried, what success would look like…"
                    className="field resize-none"
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={errors.details ? "contact-details-error" : "contact-details-hint"}
                  />
                  <div className="mt-1 flex justify-between gap-3">
                    {errors.details ? (
                      <p id="contact-details-error" className="text-[0.65rem] text-red-500">{errors.details}</p>
                    ) : (
                      <p id="contact-details-hint" className="text-[0.65rem] text-muted">
                        There is no perfect brief. Context is enough.
                      </p>
                    )}
                    <span className="text-[0.6rem] text-muted">{values.details.length}</span>
                  </div>
                  <div className="mt-6">
                    <label htmlFor="contact-referral" className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
                      How did you find us?
                    </label>
                    <input
                      id="contact-referral"
                      value={values.referral}
                      onChange={(event) => update("referral", event.target.value)}
                      placeholder="Optional"
                      className="field"
                    />
                  </div>
                  <label className="mt-7 flex items-start gap-3 text-xs leading-relaxed text-muted">
                    <input
                      type="checkbox"
                      checked={values.consent}
                      onChange={(event) => update("consent", event.target.checked)}
                      className="mt-0.5 size-4 accent-[#3857FF]"
                      aria-invalid={Boolean(errors.consent)}
                    />
                    <span>
                      I agree that Sable may store and use these details to respond to my enquiry.
                      See the{" "}
                      <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
                        privacy policy
                      </Link>
                      . *
                    </span>
                  </label>
                  {errors.consent ? <p className="mt-1 text-[0.65rem] text-red-500">{errors.consent}</p> : null}
                </div>
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-line p-5 sm:p-7">
        <button
          type="button"
          onClick={() => setStep((current) => Math.max(current - 1, 1))}
          disabled={step === 1}
          className="inline-flex items-center gap-2 text-[0.62rem] font-semibold tracking-[0.1em] uppercase transition-opacity disabled:opacity-25"
        >
          <ArrowLeft size={14} />
          Back
        </button>
        {step < 3 ? (
          <button
            type="button"
            onClick={nextStep}
            className="inline-flex items-center gap-3 bg-ink px-5 py-3.5 text-[0.62rem] font-semibold tracking-[0.1em] text-paper uppercase transition-colors hover:bg-electric hover:text-white"
          >
            Continue
            <ArrowRight size={14} />
          </button>
        ) : (
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center gap-3 bg-ink px-5 py-3.5 text-[0.62rem] font-semibold tracking-[0.1em] text-paper uppercase transition-colors hover:bg-electric hover:text-white disabled:opacity-50"
          >
            {pending ? <LoaderCircle size={14} className="animate-spin" /> : <ArrowRight size={14} />}
            {pending ? "Sending" : "Send enquiry"}
          </button>
        )}
      </div>
    </form>
  );
}
