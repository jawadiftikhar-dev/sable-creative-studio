"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import type { Testimonial } from "@/data/testimonials";

export function TestimonialSlider({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const testimonial = testimonials[index];

  function move(step: number) {
    setDirection(step);
    setIndex((current) => (current + step + testimonials.length) % testimonials.length);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-3">
        <p className="eyebrow">In their words</p>
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => move(-1)}
            className="grid size-11 place-items-center border border-line transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            aria-label="Previous testimonial"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            className="grid size-11 place-items-center border border-line transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            aria-label="Next testimonial"
          >
            <ArrowRight size={16} />
          </button>
          <span className="ml-2 text-[0.65rem] tracking-[0.1em] text-muted tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="lg:col-span-9">
        <div className="relative min-h-[18rem] overflow-hidden sm:min-h-[16rem]" aria-live="polite">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={testimonial.name}
              custom={direction}
              initial={{ opacity: 0, x: direction * 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -28 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <blockquote className="font-display text-[clamp(1.6rem,3.5vw,3.2rem)] leading-[1.08] tracking-[-0.045em]">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.65rem] tracking-[0.08em] uppercase">
                <span className="font-semibold">{testimonial.name}</span>
                <span className="size-1 rounded-full bg-electric" />
                <span className="text-muted">
                  {testimonial.role}, {testimonial.company}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-2 flex gap-1.5">
          {testimonials.map((item, dotIndex) => (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                setDirection(dotIndex > index ? 1 : -1);
                setIndex(dotIndex);
              }}
              className={`h-1 flex-1 transition-colors ${
                dotIndex === index ? "bg-electric" : "bg-line hover:bg-muted"
              }`}
              aria-label={`Go to testimonial ${dotIndex + 1}`}
              aria-current={dotIndex === index}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
