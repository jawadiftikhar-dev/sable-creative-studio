"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/theme-provider";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className={cn(
        "group relative grid size-10 place-items-center border border-line text-ink transition-colors hover:border-ink/40 hover:bg-ink hover:text-paper",
        className,
      )}
    >
      <Sun
        size={16}
        strokeWidth={1.6}
        aria-hidden="true"
        className="hidden dark:block"
      />
      <Moon
        size={16}
        strokeWidth={1.6}
        aria-hidden="true"
        className="block dark:hidden"
      />
    </button>
  );
}
