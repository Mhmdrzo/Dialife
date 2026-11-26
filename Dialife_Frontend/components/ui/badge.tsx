import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

const badgeVariants = {
  neutral: "border-border bg-surface-muted text-text-muted",
  primary: "border-primary-soft bg-primary-subtle text-primary-strong",
  secondary: "border-secondary-border bg-secondary-soft text-secondary",
  success: "border-success-border bg-success-soft text-success-strong",
  warning: "border-warning-border bg-warning-soft text-warning-strong",
  danger: "border-danger-border bg-danger-soft text-danger-strong",
  info: "border-info/30 bg-surface text-text",
} as const;

export type BadgeVariant = keyof typeof badgeVariants;

export interface BadgeProps extends ComponentPropsWithoutRef<"span"> {
  variant?: BadgeVariant;
  /** Adds a small status dot before the label. */
  withDot?: boolean;
}

const dotVariants: Record<BadgeVariant, string> = {
  neutral: "bg-text-subtle",
  primary: "bg-primary",
  secondary: "bg-secondary",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
};

export function Badge({
  variant = "neutral",
  withDot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-label-sm whitespace-nowrap",
        badgeVariants[variant],
        className,
      )}
      {...props}
    >
      {withDot ? (
        <span aria-hidden className={cn("size-1.5 rounded-full", dotVariants[variant])} />
      ) : null}
      {children}
    </span>
  );
}
