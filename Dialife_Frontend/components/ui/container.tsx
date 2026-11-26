import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

const containerSizes = {
  content: "max-w-content",
  full: "",
} as const;

export type ContainerSize = keyof typeof containerSizes;

export interface ContainerProps extends ComponentPropsWithoutRef<"div"> {
  size?: ContainerSize;
}

/**
 * Page-level horizontal container. Padding follows the responsive outer-margin
 * tokens (16 / 24 / 40 px); width is capped at 1200px for readable line length.
 */
export function Container({
  size = "content",
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-margin sm:px-margin-tablet lg:px-margin-desktop",
        containerSizes[size],
        className,
      )}
      {...props}
    />
  );
}
