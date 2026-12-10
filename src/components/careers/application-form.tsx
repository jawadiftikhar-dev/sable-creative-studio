"use client";

import { Check, LoaderCircle, Send } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { siteConfig } from "@/data/site";

type Errors = Partial<Record<"name" | "email" | "portfolio" | "note" | "consent", string>>;

export function ApplicationForm({
  jobSlug,
  jobTitle,
}: {
  jobSlug: string;
  jobTitle: string;
}) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    portfolio: "",
    linkedin: "",
    note: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  function update<K extends keyof typeof values>(key: K, value: (typeof values)[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate() {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = "Enter a valid email address.";
    if (values.portfolio.trim()) {
      try {
        new URL(values.portfolio.trim());
      } catch {
        next.portfolio = "Enter a full URL, including https://";
      }
    }
    if (values.note.trim().length < 30)
      next.note = "A little more context, please – at least 30 characters.";
    if (!values.consent) next.consent = "Please agree so we can review your application.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      const subject = encodeURIComponent(`Application – ${jobTitle} – ${values.name}`);
      const body = encodeURIComponent(
        [
          `Role: ${jobTitle}`,
          `Name: ${values.name}`,
          `Email: ${values.email}`,
          `Portfolio: ${values.portfolio || "–"}`,
          `LinkedIn: ${values.linkedin || "–"}`,
          "",
          values.note,
        ].join("\n"),
      );
      window.location.href = `mailto:${siteConfig.author.email}?subject=${subject}&body=${body}`;
      toast({
        title: "Opening your email app",
        description:
          "This GitHub Pages demo is static, so the application is sent from your email app.",
        variant: "info",
      });
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, jobSlug, jobTitle }),
      });
      if (!response.ok) throw new Error("Application failed");
      setSubmitted(true);
      toast({
        title: "Application received",
        description: "Thank you. We read every one and will be in touch if there is a fit.",
        variant: "success",
      });
    } catch {
      toast({
        title: "Could not send application",
        description: "Please try again, or email careers@sable.studio.",
        variant: "error",
      });
    } finally {
      setPending(false);
    }
  }

  if (submitted) {
    return (
      <div className="border border-line bg-surface p-8 sm:p-10">
        <span className="grid size-12 place-items-center rounded-full bg-electric text-white">
          <Check size={20} />
        </span>
        <h3 className="mt-6 font-display text-3xl tracking-[-0.04em]">Application received.</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          Thank you for taking the time. We read every application ourselves and will reply if there
          is a reason to continue the conversation.
        </p>
        <Link
          href="/careers"
          className="mt-7 inline-flex text-[0.62rem] font-semibold tracking-[0.1em] uppercase underline underline-offset-4 hover:text-electric"
        >
          Back to all roles
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-line bg-surface p-6 sm:p-8">
      <div className="flex items-start justify-between gap-5 border-b border-line pb-5">
        <div>
          <p className="eyebrow">Apply</p>
          <h2 className="mt-4 font-display text-3xl tracking-[-0.045em]">For {jobTitle}</h2>
        </div>
        <span className="text-[0.58rem] tracking-[0.08em] text-muted uppercase">All fields marked *</span>
      </div>

      <div className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <div>
          <label htmlFor="app-name" className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
            Your name *
          </label>
          <input
            id="app-name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            className="field"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "app-name-error" : undefined}
          />
          {errors.name ? (
            <p id="app-name-error" className="mt-1 text-[0.65rem] text-red-500">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="app-email" className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
            Email *
          </label>
          <input
            id="app-email"
            type="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            className="field"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "app-email-error" : undefined}
          />
          {errors.email ? (
            <p id="app-email-error" className="mt-1 text-[0.65rem] text-red-500">
              {errors.email}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="app-portfolio" className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
            Portfolio URL
          </label>
          <input
            id="app-portfolio"
            value={values.portfolio}
            onChange={(event) => update("portfolio", event.target.value)}
            className="field"
            placeholder="https://"
            aria-invalid={Boolean(errors.portfolio)}
            aria-describedby={errors.portfolio ? "app-portfolio-error" : undefined}
          />
          {errors.portfolio ? (
            <p id="app-portfolio-error" className="mt-1 text-[0.65rem] text-red-500">
              {errors.portfolio}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="app-linkedin" className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
            LinkedIn
          </label>
          <input
            id="app-linkedin"
            value={values.linkedin}
            onChange={(event) => update("linkedin", event.target.value)}
            className="field"
            placeholder="https://"
          />
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="app-note" className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
          Why this role? *
        </label>
        <textarea
          id="app-note"
          rows={5}
          value={values.note}
          onChange={(event) => update("note", event.target.value)}
          className="field resize-none"
          placeholder="A few honest lines about you, your work and what you want to make next."
          aria-invalid={Boolean(errors.note)}
          aria-describedby={errors.note ? "app-note-error" : undefined}
        />
        {errors.note ? (
          <p id="app-note-error" className="mt-1 text-[0.65rem] text-red-500">
            {errors.note}
          </p>
        ) : null}
      </div>

      <div className="mt-6">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-muted">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(event) => update("consent", event.target.checked)}
            className="mt-0.5 size-4 accent-[#3857FF]"
            aria-invalid={Boolean(errors.consent)}
          />
          <span>
            I agree that Sable may store and review my application for this role. See the{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
              privacy policy
            </Link>
            . *
          </span>
        </label>
        {errors.consent ? <p className="mt-1 text-[0.65rem] text-red-500">{errors.consent}</p> : null}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-7 inline-flex items-center gap-3 bg-ink px-5 py-4 text-[0.62rem] font-semibold tracking-[0.12em] text-paper uppercase transition-colors hover:bg-electric hover:text-white disabled:opacity-50"
      >
        {pending ? <LoaderCircle size={15} className="animate-spin" /> : <Send size={15} />}
        {pending ? "Sending" : "Send application"}
      </button>
    </form>
  );
}
