import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="shell relative z-10 flex min-h-[calc(100svh-5rem)] flex-col justify-between py-8">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-4 text-[0.6rem] font-medium tracking-[0.12em] text-muted uppercase">
          <span>Error 404</span>
          <span>Nothing here, deliberately or otherwise</span>
        </div>

        <div className="relative py-16">
          <div
            aria-hidden="true"
            className="blue-orb absolute top-1/2 right-0 size-40 -translate-y-1/2 rounded-full opacity-90 sm:right-[8%] sm:size-64"
          />
          <p className="display text-[clamp(8rem,34vw,30rem)] leading-[0.65] text-ink">404</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-12">
            <h1 className="display text-[clamp(2.5rem,6vw,6rem)] sm:col-span-8">
              This page has left the studio.
            </h1>
            <p className="max-w-sm self-end text-sm leading-relaxed text-muted sm:col-span-4">
              The link may be old, the address may be wrong, or the idea may have moved on.
              There is plenty to find from here.
            </p>
          </div>
        </div>

        <div className="grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
          <Link
            href="/"
            className="group flex items-center justify-between gap-3 border border-line p-4 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            <span className="text-[0.62rem] font-semibold tracking-[0.1em] uppercase">
              Back home
            </span>
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/portfolio"
            className="group flex items-center justify-between gap-3 border border-line p-4 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            <span className="text-[0.62rem] font-semibold tracking-[0.1em] uppercase">
              See the work
            </span>
            <ArrowUpRight size={15} />
          </Link>
          <Link
            href="/contact"
            className="group flex items-center justify-between gap-3 border border-line p-4 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            <span className="text-[0.62rem] font-semibold tracking-[0.1em] uppercase">
              Start a conversation
            </span>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
