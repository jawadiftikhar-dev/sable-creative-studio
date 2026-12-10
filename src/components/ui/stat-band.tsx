import { studioStats } from "@/data/site";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { cn } from "@/lib/utils";

export function StatBand({
  className,
  stats = studioStats,
  inverted = true,
}: {
  className?: string;
  stats?: typeof studioStats;
  inverted?: boolean;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 border-y lg:grid-cols-4",
        inverted ? "border-white/15 bg-obsidian text-warm" : "border-line bg-paper text-ink",
        className,
      )}
    >
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={cn(
            "p-6 sm:p-8 lg:p-10",
            inverted ? "border-white/15" : "border-line",
            index % 2 === 1 && "border-l",
            index >= 2 && "border-t lg:border-t-0",
            index > 0 && "lg:border-l",
          )}
        >
          <p className="display text-[clamp(2.5rem,5vw,4.8rem)]">
            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
          </p>
          <p
            className={cn(
              "mt-3 text-[0.65rem] font-medium tracking-[0.13em] uppercase",
              inverted ? "text-white/50" : "text-muted",
            )}
          >
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
