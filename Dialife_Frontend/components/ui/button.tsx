import { LoaderCircle } from "lucide-react";
import type { ComponentPropsWithRef, ReactNode } from "react";

import { cn } from "@/lib/cn";

const buttonVariants = {
  primary:
    "bg-primary text-on-primary shadow-level-1 hover:bg-primary-strong",
  secondary:
    "border border-secondary-border bg-secondary-soft text-secondary hover:bg-secondary-soft/70",
  destructive: "bg-danger-strong text-on-danger hover:bg-danger-strong/90",
  outline:
    "border border-border-strong bg-surface text-text hover:border-primary hover:text-primary-strong",
  ghost: "text-text-muted hover:bg-primary-soft/40 hover:text-primary-strong",
} as const;

const buttonSizes = {
  sm: "min-h-control-sm gap-1.5 rounded-base px-3 text-label-lg",
  md: "min-h-control gap-2 rounded-lg px-5 text-label-lg",
  lg: "min-h-control-lg gap-2.5 rounded-lg px-6 text-body-lg",
  icon: "size-control rounded-full",
} as const;

export type ButtonVariant = keyof typeof buttonVariants;
export type ButtonSize = keyof typeof buttonSizes;

const buttonBase =
  "inline-flex shrink-0 items-center justify-center whitespace-nowrap font-semibold transition-[color,background-color,border-color,box-shadow,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring disabled:pointer-events-none disabled:opacity-50";

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/** Compose button classes for links or other elements that should look like buttons. */
export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyleOptions = {}): string {
  return cn(buttonBase, buttonVariants[variant], buttonSizes[size], className);
}

export interface ButtonProps
  extends ComponentPropsWithRef<"button">,
    Omit<ButtonStyleOptions, "className"> {
  /** Shows a spinner and prevents interaction. */
  isLoading?: boolean;
  children?: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  className,
  disabled,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {isLoading ? <LoaderCircle aria-hidden className="size-5 animate-spin" /> : null}
      {children}
    </button>
  );
}
