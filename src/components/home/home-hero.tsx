"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const lines = ["We give", "ambitious", "ideas form."];

export function HomeHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-[calc(100svh-5rem)] overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 hidden w-[38%] border-l border-line lg:block"
      />
      <motion.div
        aria-hidden="true"
        className="blue-orb absolute top-[36%] right-[-14%] size-[18rem] rounded-full opacity-90 sm:right-[-6%] sm:size-[24rem] lg:top-[22%] lg:right-[7%] lg:size-[clamp(14rem,24vw,25rem)]"
        initial={reduceMotion ? false : { scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.9 }}
        transition={{ duration: 1.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute top-[30%] right-[-18%] size-[24rem] rounded-full border border-line sm:right-[-10%] sm:size-[31rem] lg:top-[15%] lg:right-[2%] lg:size-[clamp(20rem,33vw,35rem)]"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      />

      <div className="shell relative z-10 flex min-h-[calc(100svh-5rem)] flex-col justify-between pt-8 pb-7 sm:pt-10 sm:pb-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
          <p className="eyebrow">Independent creative studio</p>
          <div className="flex items-center gap-4 text-[0.62rem] font-medium tracking-[0.12em] text-muted uppercase">
            <span>Amsterdam</span>
            <span className="size-1 rounded-full bg-muted/50" />
            <span>New York</span>
            <span className="hidden sm:inline">Est. 2012</span>
          </div>
        </div>

        <div className="flex flex-1 items-center py-14 sm:py-20">
          <h1 className="display w-full text-[clamp(3.7rem,12.8vw,12.8rem)]">
            {lines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  className="block"
                  initial={reduceMotion ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.08 + index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {index === 2 ? (
                    <>
                      ideas <span className="text-electric">form.</span>
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        <div className="grid gap-8 border-t border-line pt-6 sm:grid-cols-12 sm:items-end">
          <motion.p
            className="max-w-md text-sm leading-relaxed text-muted sm:col-span-5 sm:text-base"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
          >
            Sable is a creative studio shaping brands, digital products and experiences for
            organisations with something worth saying.
          </motion.p>
          <div className="hidden sm:block sm:col-span-4" />
          <motion.a
            href="#studio"
            className="group flex items-center justify-between gap-4 text-[0.65rem] font-semibold tracking-[0.13em] uppercase sm:col-span-3 sm:justify-self-end"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
          >
            Scroll to explore
            <span className="grid size-10 place-items-center rounded-full border border-line transition-colors group-hover:border-electric group-hover:bg-electric group-hover:text-white">
              <ArrowDown size={15} aria-hidden="true" />
            </span>
          </motion.a>
        </div>
      </div>

      <span className="vertical-caption absolute top-1/2 right-4 hidden -translate-y-1/2 text-[0.58rem] tracking-[0.2em] text-muted uppercase xl:block">
        Strategy · Identity · Digital
      </span>
    </section>
  );
}
