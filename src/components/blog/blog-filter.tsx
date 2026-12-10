"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import type { Post } from "@/data/posts";
import { cn, formatDate } from "@/lib/utils";

export function BlogFilter({ posts, categories }: { posts: Post[]; categories: string[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const term = deferredQuery.trim().toLowerCase();
    return posts.filter(
      (post) =>
        (category === "All" || post.category === category) &&
        (!term ||
          `${post.title} ${post.excerpt} ${post.category} ${post.author.name}`
            .toLowerCase()
            .includes(term)),
    );
  }, [category, deferredQuery, posts]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-line py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={cn(
                "border px-3 py-2 text-[0.6rem] font-semibold tracking-[0.09em] uppercase transition-colors",
                category === item
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-muted hover:border-ink/40 hover:text-ink",
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="flex h-10 items-center gap-2 border border-line px-3 focus-within:border-electric sm:w-64">
          <Search size={14} className="shrink-0 text-muted" aria-hidden="true" />
          <span className="sr-only">Search the journal</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the journal…"
            className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-muted/70"
          />
          {query ? (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
              <X size={13} className="text-muted hover:text-ink" />
            </button>
          ) : null}
        </label>
      </div>

      <div className="flex items-center justify-between py-4 text-[0.6rem] tracking-[0.1em] text-muted uppercase">
        <p aria-live="polite">{filtered.length} articles</p>
        {category !== "All" || query ? (
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="underline underline-offset-4 hover:text-ink"
          >
            Clear
          </button>
        ) : (
          <span>Newest first</span>
        )}
      </div>

      <motion.div layout className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((post, index) => {
            const isLead = index === 0 && !query && category === "All";
            return (
              <motion.article
                layout
                key={post.slug}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={isLead ? "md:col-span-2" : undefined}
              >
                <Link href={`/blog/${post.slug}`} className="group block">
                  <div
                    className={cn(
                      "relative overflow-hidden bg-surface",
                      isLead ? "aspect-[16/9] md:aspect-[16/7]" : "aspect-[16/10]",
                    )}
                  >
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes={isLead ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-4 left-4 border border-white/25 bg-black/20 px-2 py-1 text-[0.55rem] tracking-[0.1em] text-white uppercase backdrop-blur-sm">
                      {post.category}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 border-b border-line py-3 text-[0.58rem] tracking-[0.08em] text-muted uppercase">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span className="size-1 rounded-full bg-muted/50" />
                    <span>{post.readingTime}</span>
                    <span className="size-1 rounded-full bg-muted/50" />
                    <span>{post.author.name}</span>
                  </div>
                  <h2
                    className={cn(
                      "mt-4 font-display leading-[1.05] tracking-[-0.04em] transition-colors group-hover:text-electric",
                      isLead
                        ? "max-w-3xl text-[clamp(1.8rem,3.5vw,3rem)]"
                        : "max-w-xl text-[clamp(1.4rem,2.6vw,2rem)]",
                    )}
                  >
                    {post.title}
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{post.excerpt}</p>
                </Link>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {!filtered.length ? (
        <div className="border-y border-line py-20 text-center">
          <p className="font-display text-2xl tracking-[-0.04em]">No articles found.</p>
          <p className="mt-2 text-sm text-muted">Try a different category or a broader search.</p>
        </div>
      ) : null}
    </div>
  );
}
