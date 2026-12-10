"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

export function ServiceShowcase({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  const service = services[active];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-6">
        <div className="border-t border-line">
          {services.map((item, index) => {
            const isActive = index === active;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                aria-pressed={isActive}
                aria-controls="service-preview"
                className={cn(
                  "group flex w-full items-center gap-4 border-b border-line py-4 text-left transition-colors sm:py-5",
                  isActive ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                <span className="w-7 shrink-0 text-[0.6rem] tracking-[0.1em]">{item.number}</span>
                <span
                  className={cn(
                    "flex-1 font-display text-[clamp(1.6rem,3.6vw,2.8rem)] tracking-[-0.05em] transition-colors",
                    isActive && "text-electric",
                  )}
                >
                  {item.title}
                </span>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className={cn(
                    "shrink-0 transition-all duration-300",
                    isActive
                      ? "translate-x-0 translate-y-0 text-electric opacity-100"
                      : "-translate-x-1 translate-y-1 opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-60",
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div id="service-preview" className="lg:col-span-6" aria-live="polite">
        <div className="relative aspect-[4/3] overflow-hidden bg-surface">
          <AnimatePresence mode="wait">
            <motion.div
              key={service.image}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={service.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <span className="absolute top-4 right-4 border border-white/30 bg-black/20 px-2 py-1 text-[0.58rem] tracking-[0.12em] text-white uppercase backdrop-blur-sm">
            {service.number} / 06
          </span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={service.slug}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="pt-5"
          >
            <p className="max-w-xl text-sm leading-relaxed text-muted">{service.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {service.capabilities.slice(0, 4).map((capability) => (
                <span
                  key={capability}
                  className="border border-line px-2.5 py-1 text-[0.58rem] font-medium tracking-[0.08em] text-muted uppercase"
                >
                  {capability}
                </span>
              ))}
            </div>
            <Link
              href={`/services/${service.slug}`}
              className="group mt-6 inline-flex items-center gap-2 text-[0.65rem] font-semibold tracking-[0.12em] uppercase"
            >
              Explore {service.title}
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
