"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="border-b border-line">
      <div className="shell flex min-h-[calc(100svh-5rem)] flex-col justify-between py-8">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-4 text-[0.6rem] font-medium tracking-[0.12em] text-muted uppercase">
          <span>Unexpected error</span>
          <span>{error.digest ? `Ref ${error.digest}` : "The studio has been notified"}</span>
        </div>
        <div className="py-16">
          <p className="display text-[clamp(5rem,17vw,16rem)] leading-[0.7] text-electric">Oops.</p>
          <h1 className="display mt-10 max-w-4xl text-[clamp(2.5rem,6vw,6rem)]">
            Something broke.
            <br />
            Not you.
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
            An unexpected error interrupted this page. You can try again, or head somewhere that
            is working.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-3 bg-ink px-5 py-4 text-[0.62rem] font-semibold tracking-[0.1em] text-paper uppercase transition-colors hover:bg-electric hover:text-white"
            >
              <RotateCcw size={14} />
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-3 border border-line px-5 py-4 text-[0.62rem] font-semibold tracking-[0.1em] uppercase transition-colors hover:border-ink"
            >
              Back home
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
        <div className="border-t border-line pt-5 text-[0.6rem] tracking-[0.08em] text-muted uppercase">
          If it keeps happening, tell us at hello@sable.studio.
        </div>
      </div>
    </section>
  );
}
