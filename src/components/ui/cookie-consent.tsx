"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useToast } from "@/components/providers/toast-provider";

const STORAGE_KEY = "sable-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (window.localStorage.getItem(STORAGE_KEY)) return;
    const timer = window.setTimeout(() => setVisible(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  function choose(value: "all" | "essential") {
    window.localStorage.setItem(STORAGE_KEY, value);
    window.dispatchEvent(new Event("sable-cookie-change"));
    setVisible(false);
    toast({
      title: value === "all" ? "All cookies accepted" : "Essential cookies only",
      description: "Your choice has been saved. You can change it any time.",
      variant: "success",
    });
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 bottom-3 z-[180] border border-line bg-surface p-5 text-ink shadow-[0_20px_70px_rgba(0,0,0,0.2)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:max-w-[25rem]"
          role="dialog"
          aria-label="Cookie preferences"
        >
          <p className="eyebrow">Cookies</p>
          <p className="mt-3 font-display text-lg tracking-[-0.03em]">
            A small choice, handled properly.
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            We use essential cookies to make this site work, and optional analytics only if you
            agree. Read our{" "}
            <Link href="/cookies" className="text-ink underline underline-offset-2">
              cookie policy
            </Link>
            .
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => choose("all")}
              className="bg-ink px-4 py-2.5 text-[0.68rem] font-semibold tracking-[0.12em] text-paper uppercase transition-colors hover:bg-electric hover:text-white"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={() => choose("essential")}
              className="border border-line px-4 py-2.5 text-[0.68rem] font-semibold tracking-[0.12em] uppercase transition-colors hover:border-ink"
            >
              Essential only
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
