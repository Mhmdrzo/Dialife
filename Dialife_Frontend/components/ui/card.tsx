import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

const cardVariants = {
  default: "border-border shadow-level-1",
  flat: "border-border",
  interactive:
    "border-border shadow-level-1 transition-shadow duration-200 hover:shadow-level-2",
} as const;

export type CardVariant = keyof typeof cardVariants;

export interface CardProps extends ComponentPropsWithoutRef<"div"> {
  variant?: CardVariant;
}

export function Card({ variant = "default", className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-surface",
        cardVariants[variant],
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-md p-lg",
        className,
      )}
      {...props}
    />
  );
}

export interface CardTitleProps extends ComponentPropsWithoutRef<"h3"> {
  as?: "h2" | "h3" | "h4";
}

export function CardTitle({ as: Title = "h3", className, ...props }: CardTitleProps) {
  return (
    <Title
      className={cn("text-headline-md text-text", className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      className={cn("text-body-md text-text-muted", className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("px-lg pb-lg", className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-md border-t border-separator px-lg py-md",
        className,
      )}
      {...props}
    />
  );
}
