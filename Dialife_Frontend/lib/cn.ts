import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Tailwind Merge does not know the project's custom typography/color tokens and
 * would otherwise treat `text-body-md` (size) and `text-text` (color) as the
 * same class group. Register the tokens explicitly so composition is safe.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "headline-xl-mobile",
            "headline-xl",
            "headline-lg-mobile",
            "headline-lg",
            "headline-md",
            "body-lg",
            "body-md",
            "body-sm",
            "label-lg",
            "label-md",
            "label-sm",
            "metric-display",
          ],
        },
      ],
      "text-color": [
        {
          text: [
            "text",
            "text-muted",
            "text-subtle",
            "on-primary",
            "on-danger",
            "primary",
            "primary-strong",
            "primary-soft",
            "primary-subtle",
            "secondary",
            "success",
            "success-strong",
            "warning",
            "warning-strong",
            "danger",
            "danger-strong",
            "info",
          ],
        },
      ],
    },
  },
});

/**
 * Merge conditional class names and resolve conflicting Tailwind utilities.
 * All UI components accept a `className` prop and pass it through `cn`.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
