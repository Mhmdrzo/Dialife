import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
type HeadingSize = "xl" | "lg" | "md";

const headingSizes: Record<HeadingSize, string> = {
  xl: "text-headline-xl-mobile sm:text-headline-xl",
  lg: "text-headline-lg-mobile sm:text-headline-lg",
  md: "text-headline-md",
};

const defaultSizeByLevel: Record<HeadingLevel, HeadingSize> = {
  h1: "xl",
  h2: "lg",
  h3: "md",
  h4: "md",
  h5: "md",
  h6: "md",
};

export interface HeadingProps extends ComponentPropsWithoutRef<"h2"> {
  as?: HeadingLevel;
  size?: HeadingSize;
}

export function Heading({
  as: Tag = "h2",
  size,
  className,
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "text-balance text-text",
        headingSizes[size ?? defaultSizeByLevel[Tag]],
        className,
      )}
      {...props}
    />
  );
}

type TextVariant =
  | "body-lg"
  | "body-md"
  | "body-sm"
  | "label-lg"
  | "label-md"
  | "label-sm";

type TextTone = "default" | "muted" | "subtle" | "primary" | "success" | "danger";

const textVariants: Record<TextVariant, string> = {
  "body-lg": "text-body-lg",
  "body-md": "text-body-md",
  "body-sm": "text-body-sm",
  "label-lg": "text-label-lg",
  "label-md": "text-label-md",
  "label-sm": "text-label-sm",
};

const textTones: Record<TextTone, string> = {
  default: "text-text",
  muted: "text-text-muted",
  subtle: "text-text-subtle",
  primary: "text-primary-strong",
  success: "text-success-strong",
  danger: "text-danger-strong",
};

export interface TextProps extends ComponentPropsWithoutRef<"p"> {
  as?: "p" | "span" | "div" | "small";
  variant?: TextVariant;
  tone?: TextTone;
}

export function Text({
  as: Tag = "p",
  variant = "body-md",
  tone = "default",
  className,
  ...props
}: TextProps) {
  return (
    <Tag
      className={cn(textVariants[variant], textTones[tone], className)}
      {...props}
    />
  );
}

export interface LabelProps extends ComponentPropsWithoutRef<"span"> {
  tone?: TextTone;
}

/** Small, semibold label for form fields and metadata. */
export function Label({ tone = "default", className, ...props }: LabelProps) {
  return (
    <span
      className={cn("text-label-lg", textTones[tone], className)}
      {...props}
    />
  );
}
