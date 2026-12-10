import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "text" | "inverted";
  className?: string;
  external?: boolean;
};

export function ArrowLink({
  href,
  children,
  variant = "text",
  className,
  external,
}: ArrowLinkProps) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-3 text-[0.7rem] font-semibold tracking-[0.13em] uppercase transition-colors duration-300",
    variant === "solid" &&
      "bg-ink px-5 py-4 text-paper hover:bg-electric hover:text-white",
    variant === "inverted" &&
      "bg-warm px-5 py-4 text-obsidian hover:bg-electric hover:text-white",
    variant === "outline" &&
      "border border-line px-5 py-4 text-ink hover:border-ink hover:bg-ink hover:text-paper",
    variant === "text" && "text-ink",
    className,
  );

  const icon = external ? (
    <ArrowUpRight
      size={15}
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  ) : (
    <ArrowRight
      size={15}
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:translate-x-1"
    />
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes}>
        {children}
        {icon}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {icon}
    </Link>
  );
}
