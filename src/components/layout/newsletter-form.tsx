"use client";

import { ArrowRight, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const { toast } = useToast();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      toast({
        title: "Check your email address",
        description: "That address does not look quite right.",
        variant: "error",
      });
      return;
    }

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      window.localStorage.setItem("sable-newsletter", value);
      setEmail("");
      toast({
        title: "Saved in this demo",
        description:
          "GitHub Pages is static, so connect your email provider when you deploy the full site.",
        variant: "success",
      });
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });
      if (!response.ok) throw new Error("Request failed");
      setEmail("");
      toast({
        title: "You are on the list",
        description: "Occasional studio notes, no noise.",
        variant: "success",
      });
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please try again in a moment.",
        variant: "error",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? "max-w-sm" : "max-w-md"}>
      <label
        htmlFor={compact ? "newsletter-compact" : "newsletter-footer"}
        className="text-[0.62rem] font-semibold tracking-[0.14em] text-muted uppercase"
      >
        Studio notes, occasionally
      </label>
      <div className="mt-2 flex items-center border-b border-line pb-3 focus-within:border-electric">
        <input
          id={compact ? "newsletter-compact" : "newsletter-footer"}
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.com"
          autoComplete="email"
          className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-muted/70"
          aria-describedby="newsletter-note"
        />
        <button
          type="submit"
          disabled={pending}
          className="group ml-2 grid size-10 shrink-0 place-items-center bg-ink text-paper transition-colors hover:bg-electric hover:text-white disabled:opacity-50"
          aria-label="Subscribe to the newsletter"
        >
          {pending ? (
            <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
          ) : (
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            />
          )}
        </button>
      </div>
      <p id="newsletter-note" className="mt-2 text-[0.65rem] leading-relaxed text-muted">
        Ideas, work and the odd useful thing. Unsubscribe any time. See our{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
