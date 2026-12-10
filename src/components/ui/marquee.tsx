import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  slow?: boolean;
};

export function Marquee({ children, className, reverse, slow }: MarqueeProps) {
  return (
    <div
      className={cn("marquee", slow && "marquee-slow", className)}
    >
      <div className={cn("marquee-track", reverse && "reverse")}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div aria-hidden="true" className="flex shrink-0 items-center">
          {children}
        </div>
      </div>
    </div>
  );
}
