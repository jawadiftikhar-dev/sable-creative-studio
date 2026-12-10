import type { Resource } from "@/data/resources";
import { cn } from "@/lib/utils";

export function ResourceCover({
  resource,
  index = 0,
  className,
}: {
  resource: Resource;
  index?: number;
  className?: string;
}) {
  const variant = index % 3;

  return (
    <div
      className={cn(
        "relative flex aspect-[4/3] flex-col justify-between overflow-hidden border border-line p-5 sm:p-6",
        variant === 0 && "bg-obsidian text-warm",
        variant === 1 && "bg-electric text-white",
        variant === 2 && "bg-warm text-obsidian dark:bg-[#242424] dark:text-warm",
        className,
      )}
    >
      {variant === 0 ? (
        <div
          aria-hidden="true"
          className="blue-orb absolute -right-12 -bottom-16 size-48 rounded-full opacity-80"
        />
      ) : null}
      {variant === 1 ? (
        <div
          aria-hidden="true"
          className="absolute -top-20 -right-20 size-64 rounded-full border border-white/25"
        />
      ) : null}
      {variant === 2 ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_right,currentColor_1px,transparent_1px)] bg-[size:25%_100%] opacity-[0.08]"
        />
      ) : null}

      <div className="relative flex items-start justify-between gap-3 text-[0.55rem] font-semibold tracking-[0.12em] uppercase">
        <span>{resource.category}</span>
        <span className="opacity-60">{resource.format}</span>
      </div>

      <div className="relative">
        <p className="font-display text-[clamp(4rem,9vw,7.5rem)] leading-[0.7] tracking-[-0.08em] opacity-20">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-5 max-w-[85%] font-display text-[clamp(1.35rem,2.6vw,2.1rem)] leading-[0.98] tracking-[-0.05em]">
          {resource.title}
        </h3>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-current/20 pt-3 text-[0.55rem] tracking-[0.08em] uppercase opacity-60">
          <span>{resource.pages} pages</span>
          <span>Free download</span>
        </div>
      </div>
    </div>
  );
}
