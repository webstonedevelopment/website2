"use client";

import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { Magnetic } from "./magnetic";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary";

/**
 * Island CTA with a button-in-button trailing icon. On press it scales down
 * (physical feedback); on hover the nested icon drifts diagonally. Wrapped in
 * a magnetic field by default.
 */
export function CtaLink({
  href,
  children,
  variant = "primary",
  className,
  magnetic = true,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  magnetic?: boolean;
  onClick?: () => void;
}) {
  const isPrimary = variant === "primary";

  const link = (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-full py-2 pl-5 pr-2 font-medium transition-[transform,background-color,border-color,color] duration-200 ease-fluid active:scale-[0.97]",
        isPrimary
          ? "bg-accent text-on-accent hover:bg-accent-strong"
          : "border border-line-strong text-ink hover:border-ink/40 hover:bg-ink/[0.04]",
        className,
      )}
    >
      <span className="leading-none">{children}</span>
      <span
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 ease-fluid group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
          isPrimary ? "bg-on-accent/10" : "bg-ink/10",
        )}
      >
        <ArrowUpRight weight="bold" className="h-4 w-4" />
      </span>
    </Link>
  );

  if (!magnetic) return link;
  return (
    <Magnetic className="inline-block" strength={0.35}>
      {link}
    </Magnetic>
  );
}
