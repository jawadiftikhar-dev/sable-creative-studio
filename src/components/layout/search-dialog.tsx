"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { searchItems } from "@/data/search";
import { cn } from "@/lib/utils";

type SearchDialogProps = {
  open: boolean;
  onClose: () => void;
};

const suggestions = ["Brand strategy", "Aperture", "Pricing", "Resources", "Team"];

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const router = useRouter();

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) {
      return searchItems
        .filter((item) => ["Page", "Project", "Service", "Journal"].includes(item.category))
        .slice(0, 8);
    }
    const words = term.split(/\s+/);
    return searchItems
      .map((item) => {
        const haystack = `${item.title} ${item.description} ${item.category}`.toLowerCase();
        const score = words.reduce((total, word) => {
          if (item.title.toLowerCase().includes(word)) return total + 4;
          if (haystack.includes(word)) return total + 1;
          return total;
        }, 0);
        return { item, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .map((entry) => entry.item);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    previouslyFocused.current = document.activeElement as HTMLElement;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      previouslyFocused.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((element) => element.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
        return;
      }

      if (document.activeElement !== inputRef.current) return;

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((index) => Math.min(index + 1, results.length - 1));
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((index) => Math.max(index - 1, 0));
      }
      if (event.key === "Enter" && results[activeIndex]) {
        event.preventDefault();
        router.push(results[activeIndex].href);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, onClose, open, results, router]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[200] bg-obsidian/65 backdrop-blur-[3px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="search-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[43rem] flex-col overflow-hidden border-l border-line bg-paper text-ink shadow-[-25px_0_90px_rgba(0,0,0,0.25)]"
          >
            <div className="relative border-b border-line px-5 pt-5 pb-6 sm:px-8 sm:pt-7">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="eyebrow">Search the studio</p>
                  <h2
                    id="search-title"
                    className="mt-3 font-display text-2xl tracking-[-0.04em] sm:text-3xl"
                  >
                    Find the thread.
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="grid size-9 shrink-0 place-items-center border border-line text-muted transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                  aria-label="Close search"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mt-7 flex items-center gap-3 border-b border-ink/30 pb-3 focus-within:border-electric">
                <Search size={19} aria-hidden="true" className="shrink-0 text-muted" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActiveIndex(0);
                  }}
                  placeholder="Search projects, people, ideas…"
                  aria-label="Search"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="search-results"
                  aria-activedescendant={
                    results[activeIndex] ? `search-result-${activeIndex}` : undefined
                  }
                  className="min-w-0 flex-1 bg-transparent font-display text-[clamp(1.35rem,3vw,2rem)] tracking-[-0.04em] outline-none placeholder:text-muted/60"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setActiveIndex(0);
                      inputRef.current?.focus();
                    }}
                    className="text-muted transition-colors hover:text-ink"
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                ) : (
                  <kbd className="hidden border border-line px-1.5 py-0.5 text-[0.55rem] text-muted sm:block">
                    ESC
                  </kbd>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain">
              {!query.trim() ? (
                <div className="border-b border-line px-5 py-5 sm:px-8">
                  <p className="text-[0.55rem] font-semibold tracking-[0.12em] text-muted uppercase">
                    Try a direction
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => {
                          setQuery(suggestion);
                          setActiveIndex(0);
                          inputRef.current?.focus();
                        }}
                        className="border border-line px-2.5 py-1.5 text-[0.58rem] tracking-[0.05em] text-muted uppercase transition-colors hover:border-electric hover:text-ink"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <div id="search-results" role="listbox" className="px-3 py-3 sm:px-5">
                <div className="flex items-center justify-between px-2 pb-2 text-[0.52rem] tracking-[0.1em] text-muted uppercase">
                  <span>{query ? "Matches" : "Start here"}</span>
                  <span>{results.length} results</span>
                </div>
                {results.length ? (
                  results.map((item, index) => (
                    <Link
                      id={`search-result-${index}`}
                      key={`${item.category}-${item.href}-${item.title}`}
                      href={item.href}
                      role="option"
                      aria-selected={index === activeIndex}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={onClose}
                      className={cn(
                        "group flex items-start gap-3 px-2 py-3.5 transition-colors sm:gap-4 sm:px-3",
                        index === activeIndex ? "bg-surface" : "hover:bg-surface",
                      )}
                    >
                      <span className="mt-0.5 w-14 shrink-0 text-[0.52rem] font-semibold tracking-[0.1em] text-muted uppercase sm:w-20">
                        {item.category}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[1.05rem] leading-tight tracking-[-0.025em]">
                          {item.title}
                        </span>
                        <span className="mt-1 line-clamp-1 block text-[0.68rem] text-muted">
                          {item.description}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={14}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric"
                      />
                    </Link>
                  ))
                ) : (
                  <div className="px-3 py-14 text-center">
                    <p className="font-display text-2xl tracking-[-0.04em]">
                      No results for “{query}”.
                    </p>
                    <p className="mt-2 text-sm text-muted">
                      Try a broader term, a service or a project name.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4 text-[0.52rem] tracking-[0.08em] text-muted uppercase sm:px-8">
              <span>↑↓ navigate · ↵ open · esc close</span>
              <span>Sable index</span>
            </div>
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[2px] bg-electric" />
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
