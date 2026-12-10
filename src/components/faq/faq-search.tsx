"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Search, X } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import type { Faq } from "@/data/faqs";
import { cn } from "@/lib/utils";

export function FaqSearch({ faqs, categories }: { faqs: Faq[]; categories: string[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [open, setOpen] = useState<string | null>(null);
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const term = deferredQuery.trim().toLowerCase();
    return faqs.filter(
      (faq) =>
        (category === "All" || faq.category === category) &&
        (!term || `${faq.question} ${faq.answer}`.toLowerCase().includes(term)),
    );
  }, [category, deferredQuery, faqs]);

  return (
    <div>
      <div className="grid gap-4 border-y border-line py-5 md:grid-cols-12 md:items-center">
        <label className="flex h-11 items-center gap-3 border border-line px-4 focus-within:border-electric md:col-span-6">
          <Search size={16} className="shrink-0 text-muted" aria-hidden="true" />
          <span className="sr-only">Search questions</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ask a question, or search an answer…"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted/70"
          />
          {query ? (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
              <X size={14} className="text-muted hover:text-ink" />
            </button>
          ) : null}
        </label>
        <div className="flex flex-wrap gap-1.5 md:col-span-6 md:justify-end">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={cn(
                "border px-2.5 py-2 text-[0.58rem] font-semibold tracking-[0.08em] uppercase transition-colors",
                category === item
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-muted hover:border-ink/40 hover:text-ink",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between py-4 text-[0.6rem] tracking-[0.1em] text-muted uppercase">
        <p aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "answer" : "answers"}
        </p>
        {query || category !== "All" ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="underline underline-offset-4 hover:text-ink"
          >
            Clear
          </button>
        ) : (
          <span>Open a question</span>
        )}
      </div>

      <div className="border-t border-line">
        {filtered.map((faq) => {
          const isOpen = open === faq.question;
          const panelId = `faq-panel-${faq.question.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          return (
            <div key={faq.question} className="border-b border-line">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : faq.question)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="group flex w-full items-start gap-5 py-5 text-left sm:py-6"
              >
                <span className="mt-1 w-16 shrink-0 text-[0.55rem] tracking-[0.06em] text-muted uppercase sm:w-24">
                  {faq.category}
                </span>
                <span
                  className={cn(
                    "flex-1 font-display text-[clamp(1.15rem,2.3vw,1.7rem)] leading-[1.15] tracking-[-0.03em] transition-colors",
                    isOpen
                      ? "text-electric dark:text-[#93a4ff]"
                      : "group-hover:text-electric dark:group-hover:text-[#93a4ff]",
                  )}
                >
                  {faq.question}
                </span>
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-ink">
                  {isOpen ? <Minus size={13} /> : <Plus size={13} />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-3xl pb-6 pl-0 text-sm leading-relaxed text-muted sm:pl-[7.25rem]">
                      {faq.answer}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {!filtered.length ? (
        <div className="border-b border-line py-20 text-center">
          <p className="font-display text-2xl tracking-[-0.04em]">No answer for that yet.</p>
          <p className="mt-2 text-sm text-muted">
            Try different words, or ask us directly and we will answer honestly.
          </p>
          <a
            href="/contact"
            className="mt-6 inline-flex bg-ink px-4 py-3 text-[0.62rem] font-semibold tracking-[0.1em] text-paper uppercase"
          >
            Ask the studio
          </a>
        </div>
      ) : null}
    </div>
  );
}
