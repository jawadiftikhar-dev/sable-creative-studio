import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

type SectionHeadingProps = {
  index?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
  size?: "md" | "lg";
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  className,
  size = "lg",
}: SectionHeadingProps) {
  return (
    <div className={cn("grid gap-8 lg:grid-cols-12 lg:items-end", className)}>
      <Reveal className="lg:col-span-8">
        <div className="flex items-center gap-3">
          {index ? <span className="text-[0.68rem] font-medium tracking-[0.14em] text-muted">{index}</span> : null}
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        </div>
        <h2
          className={cn(
            "display mt-5 max-w-4xl text-balance",
            size === "lg"
              ? "text-[clamp(2.75rem,7vw,6.8rem)]"
              : "text-[clamp(2.25rem,5vw,4.5rem)]",
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description || action ? (
        <Reveal delay={0.1} className="lg:col-span-4 lg:justify-self-end">
          {description ? (
            <div className="max-w-sm text-sm leading-relaxed text-muted">{description}</div>
          ) : null}
          {action ? <div className="mt-5">{action}</div> : null}
        </Reveal>
      ) : null}
    </div>
  );
}
