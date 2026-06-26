import { cn } from "@/lib/utils";

/**
 * Webstrakt mark: a frame within a frame (the studio framing your brand),
 * which echoes the double-bezel motif used across the cards. Single simple
 * geometric mark plus wordmark.
 */
export function Logo({
  className,
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="20"
          height="20"
          rx="6"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <rect x="6.5" y="6.5" width="9" height="9" rx="2.5" fill="#f5b544" />
      </svg>
      {showWordmark && (
        <span className="font-display text-lg font-semibold tracking-tight">
          Webstrakt<span className="text-accent">.</span>
        </span>
      )}
    </span>
  );
}
