"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownUp, Search, X } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import { ProjectCard } from "@/components/work/project-card";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type PortfolioFilterProps = {
  projects: Project[];
  categories: string[];
};

export function PortfolioFilter({ projects, categories }: PortfolioFilterProps) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"newest" | "az">("newest");
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const term = deferredQuery.trim().toLowerCase();
    return projects
      .filter((project) => category === "All" || project.categories.includes(category))
      .filter(
        (project) =>
          !term ||
          `${project.title} ${project.sector} ${project.summary} ${project.services.join(" ")}`
            .toLowerCase()
            .includes(term),
      )
      .sort((a, b) =>
        sort === "newest"
          ? Number(b.year) - Number(a.year)
          : a.title.localeCompare(b.title),
      );
  }, [category, deferredQuery, projects, sort]);

  const reset = () => {
    setCategory("All");
    setQuery("");
  };

  return (
    <div>
      <div className="grid gap-5 border-y border-line py-5 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-wrap gap-1.5 lg:col-span-7">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={cn(
                "border px-3 py-2 text-[0.61rem] font-semibold tracking-[0.09em] uppercase transition-colors",
                category === item
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-muted hover:border-ink/40 hover:text-ink",
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
          <label className="flex h-10 min-w-0 flex-1 items-center gap-2 border border-line px-3 focus-within:border-electric sm:max-w-56">
            <Search size={14} aria-hidden="true" className="shrink-0 text-muted" />
            <span className="sr-only">Search projects</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter by name, sector…"
              className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-muted/70"
            />
            {query ? (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
                <X size={13} className="text-muted hover:text-ink" />
              </button>
            ) : null}
          </label>
          <button
            type="button"
            onClick={() => setSort((current) => (current === "newest" ? "az" : "newest"))}
            className="flex h-10 items-center justify-center gap-2 border border-line px-3 text-[0.6rem] font-semibold tracking-[0.08em] text-muted uppercase transition-colors hover:border-ink/40 hover:text-ink"
          >
            <ArrowDownUp size={13} aria-hidden="true" />
            {sort === "newest" ? "Newest" : "A–Z"}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between py-4 text-[0.62rem] tracking-[0.1em] text-muted uppercase">
        <p aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          {category !== "All" ? ` · ${category}` : ""}
        </p>
        {category !== "All" || query ? (
          <button type="button" onClick={reset} className="underline underline-offset-4 hover:text-ink">
            Clear filters
          </button>
        ) : (
          <span>Filtered index</span>
        )}
      </div>

      <motion.div layout className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => (
            <motion.div
              layout
              key={project.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={index % 3 === 1 ? "sm:pt-16" : undefined}
            >
              <ProjectCard
                project={project}
                aspect={index % 3 === 1 ? "portrait" : "landscape"}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {!filtered.length ? (
        <div className="border-y border-line py-20 text-center">
          <p className="font-display text-2xl tracking-[-0.04em]">Nothing matches that yet.</p>
          <p className="mt-2 text-sm text-muted">Try another category, or clear the search.</p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 bg-ink px-4 py-3 text-[0.62rem] font-semibold tracking-[0.1em] text-paper uppercase"
          >
            Reset the index
          </button>
        </div>
      ) : null}
    </div>
  );
}
