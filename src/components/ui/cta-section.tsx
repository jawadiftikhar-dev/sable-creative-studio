import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

type CtaSectionProps = {
  eyebrow?: string;
  title?: ReactNode;
  description?: string;
  href?: string;
  label?: string;
  className?: string;
};

export function CtaSection({
  eyebrow = "Start a conversation",
  title = (
    <>
      Let&apos;s make
      <br />
      something matter.
    </>
  ),
  description = "Tell us what you are building, changing or trying to understand. We will tell you honestly how we can help.",
  href = "/contact",
  label = "Start a project",
  className,
}: CtaSectionProps) {
  return (
    <section className={cn("relative overflow-hidden bg-obsidian text-warm", className)}>
      <div
        aria-hidden="true"
        className="absolute -right-24 -bottom-48 size-[30rem] rounded-full border border-white/10 sm:size-[44rem]"
      />
      <div
        aria-hidden="true"
        className="blue-orb absolute -right-10 -bottom-24 size-40 rounded-full opacity-80 blur-[1px] sm:size-64"
      />
      <div className="shell relative z-10 py-20 sm:py-28 lg:py-36">
        <Reveal>
          <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
            <span className="text-[0.65rem] font-medium tracking-[0.16em] text-white/55 uppercase">
              {eyebrow}
            </span>
            <span className="text-[0.65rem] font-medium tracking-[0.16em] text-white/40 uppercase">
              Islamabad · Pakistan
            </span>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2 className="display text-balance text-[clamp(3.25rem,9vw,8.5rem)]">{title}</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:justify-self-end">
            <p className="max-w-sm text-sm leading-relaxed text-white/60">{description}</p>
            <Link
              href={href}
              className="group mt-7 inline-flex items-center gap-4 border border-white/25 px-5 py-4 text-[0.68rem] font-semibold tracking-[0.13em] text-white uppercase transition-colors hover:bg-warm hover:text-obsidian"
            >
              {label}
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
