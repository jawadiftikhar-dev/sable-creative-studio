"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function SelectedWork({ projects }: { projects: Project[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const active = projects[activeIndex];

  if (!active) return null;

  return (
    <section className="grain relative overflow-hidden border-y border-white/15 bg-obsidian text-warm">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 hidden font-display text-[18vw] leading-none tracking-[-0.08em] text-white/[0.025] select-none lg:block"
      >
        WORK
      </div>

      <div className="shell relative z-10 py-20 sm:py-24 lg:py-28">
        <div className="grid gap-8 border-b border-white/15 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="text-[0.6rem] font-medium tracking-[0.12em] text-white/55">02</span>
              <span className="eyebrow text-warm">Selected work</span>
            </div>
            <h2 className="display mt-5 max-w-3xl text-[clamp(2.8rem,7vw,7rem)]">
              Work that earns
              <br />
              its place.
            </h2>
          </div>
          <div className="lg:col-span-3">
            <p className="max-w-sm text-sm leading-relaxed text-white/50">
              A living edit of recent projects. Different sectors, different shapes, one standard
              of care.
            </p>
          </div>
          <div className="lg:col-span-2 lg:justify-self-end">
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-3 text-[0.62rem] font-semibold tracking-[0.12em] uppercase"
            >
              All work
              <span className="grid size-9 place-items-center rounded-full border border-white/25 transition-colors group-hover:border-electric group-hover:bg-electric group-hover:text-white">
                <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="group relative aspect-[4/3] overflow-hidden bg-[#222]">
              <Link
                href={`/portfolio/${active.slug}`}
                aria-label={`View ${active.title} project`}
                className="absolute inset-0 z-10 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={active.slug}
                    initial={reduceMotion ? false : { opacity: 0, scale: 1.025 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={active.cover}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </Link>

              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
                <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-4 sm:inset-x-5 sm:top-5">
                  <span className="border border-white/25 bg-black/20 px-2.5 py-1.5 text-[0.55rem] tracking-[0.12em] text-white uppercase backdrop-blur-sm">
                    Featured · {active.number}
                  </span>
                  <span className="text-[0.58rem] tracking-[0.1em] text-white/70 uppercase">
                    {active.year}
                  </span>
                </div>

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 sm:inset-x-5 sm:bottom-5">
                  <div>
                    <p className="text-[0.56rem] tracking-[0.1em] text-white/65 uppercase">
                      {active.sector}
                    </p>
                    <p className="mt-1 font-display text-2xl tracking-[-0.045em] text-white sm:text-3xl">
                      {active.title}
                    </p>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-warm text-obsidian transition-colors group-hover:bg-electric group-hover:text-white sm:size-12">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-3 border-b border-white/15 pb-4 sm:grid-cols-[1fr_auto] sm:items-start">
              <AnimatePresence mode="wait">
                <motion.p
                  key={active.slug}
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.22 }}
                  className="max-w-lg text-xs leading-relaxed text-white/50"
                >
                  {active.summary}
                </motion.p>
              </AnimatePresence>
              <p className="text-[0.55rem] tracking-[0.08em] text-white/55 uppercase">
                {active.services.slice(0, 2).join(" / ")}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/15 pb-3 text-[0.55rem] font-medium tracking-[0.1em] text-white/55 uppercase">
              <span>Project index</span>
              <span>{String(projects.length).padStart(2, "0")} selected</span>
            </div>

            <div>
              {projects.map((project, index) => {
                const isActive = index === activeIndex;
                return (
                  <Link
                    key={project.slug}
                    href={`/portfolio/${project.slug}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    className="group grid grid-cols-[1.6rem_1fr_auto] items-center gap-4 border-b border-white/15 py-5 sm:py-6"
                  >
                    <span
                      className={cn(
                        "text-[0.58rem] transition-colors",
                        isActive ? "text-[#93a4ff]" : "text-white/50",
                      )}
                    >
                      {project.number}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={cn(
                          "block font-display text-[clamp(1.45rem,2.7vw,2.35rem)] leading-none tracking-[-0.045em] transition-colors duration-300",
                          isActive ? "text-electric" : "text-warm/70 group-hover:text-warm",
                        )}
                      >
                        {project.title}
                      </span>
                      <span className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1 text-[0.52rem] tracking-[0.08em] text-white/50 uppercase">
                        {project.categories.map((category) => (
                          <span key={category}>{category}</span>
                        ))}
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className={cn(
                        "transition-all duration-300",
                        isActive
                          ? "translate-x-0 translate-y-0 text-electric opacity-100"
                          : "-translate-x-1 translate-y-1 text-white/55 opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100",
                      )}
                    />
                  </Link>
                );
              })}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <Link
                href="/portfolio"
                className="flex items-center justify-between gap-3 bg-warm px-4 py-3.5 text-[0.6rem] font-semibold tracking-[0.1em] text-obsidian uppercase transition-colors hover:bg-electric hover:text-white"
              >
                Full portfolio
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/case-studies"
                className="flex items-center justify-between gap-3 border border-white/20 px-4 py-3.5 text-[0.6rem] font-semibold tracking-[0.1em] uppercase transition-colors hover:border-warm"
              >
                Case studies
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <p className="mt-6 max-w-sm text-[0.62rem] leading-relaxed text-white/50">
              Archive 2012–2026 · Amsterdam and New York. Full project stories live in the case
              studies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

