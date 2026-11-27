import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

/** Pulsing placeholder block for loading states. Always hidden from assistive tech. */
export function Skeleton({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      aria-hidden
      className={cn("animate-pulse rounded-base bg-surface-muted", className)}
      {...props}
    />
  );
}
