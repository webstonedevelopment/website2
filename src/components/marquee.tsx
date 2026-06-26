import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Seamless horizontal marquee. The track is duplicated and translated by -50%,
 * so the loop is gapless. Pauses to static under reduced motion (see CSS).
 */
export function Marquee({
  children,
  duration = 38,
  className,
}: {
  children: ReactNode;
  duration?: number;
  className?: string;
}) {
  return (
    <div className={cn("marquee-mask overflow-hidden", className)}>
      <div
        className="flex w-max animate-marquee"
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
