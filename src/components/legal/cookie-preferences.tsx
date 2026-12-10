"use client";

import { useSyncExternalStore } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "sable-cookie-consent";
const CHANGE_EVENT = "sable-cookie-change";

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY);
}

function getServerSnapshot() {
  return null;
}

export function CookiePreferences() {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { toast } = useToast();

  function choose(value: "all" | "essential") {
    window.localStorage.setItem(STORAGE_KEY, value);
    window.dispatchEvent(new Event(CHANGE_EVENT));
    toast({
      title: value === "all" ? "All cookies accepted" : "Essential cookies only",
      description: "Your preference has been saved in this browser.",
      variant: "success",
    });
  }

  return (
    <div className="mt-8 border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
            Your current choice
          </p>
          <p className="mt-1 text-sm text-muted">
            {consent === "all"
              ? "All cookies accepted"
              : consent === "essential"
                ? "Essential cookies only"
                : "No choice saved yet"}
          </p>
        </div>
        <span
          className={cn("size-2 rounded-full", consent ? "bg-electric" : "bg-muted/40")}
          aria-hidden="true"
        />
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => choose("all")}
          className="bg-ink px-4 py-2.5 text-[0.6rem] font-semibold tracking-[0.1em] text-paper uppercase transition-colors hover:bg-electric hover:text-white"
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={() => choose("essential")}
          className="border border-line px-4 py-2.5 text-[0.6rem] font-semibold tracking-[0.1em] uppercase transition-colors hover:border-ink"
        >
          Essential only
        </button>
      </div>
    </div>
  );
}
