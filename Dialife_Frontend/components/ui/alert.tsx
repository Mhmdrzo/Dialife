import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/cn";

export type AlertVariant = "error" | "success" | "info";

const alertVariants = {
  error: {
    className:
      "border border-danger-border bg-danger-soft text-danger-strong",
    Icon: AlertCircle,
    role: "alert",
  },
  success: {
    className:
      "border border-success-border bg-success-soft text-success-strong",
    Icon: CheckCircle2,
    role: "status",
  },
  info: {
    className: "bg-secondary-soft text-secondary",
    Icon: Info,
    role: "note",
  },
} as const;

export interface AlertProps
  extends Omit<ComponentPropsWithoutRef<"div">, "children"> {
  variant?: AlertVariant;
  children: ReactNode;
}

/** Inline feedback banner used for errors, confirmations and notices. */
export function Alert({
  variant = "info",
  className,
  children,
  ...props
}: AlertProps) {
  const { className: variantClassName, Icon, role } = alertVariants[variant];

  return (
    <div
      role={role}
      className={cn(
        "flex items-start gap-2 rounded-base px-3 py-2.5",
        variantClassName,
        className,
      )}
      {...props}
    >
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
      <span className="text-body-sm">{children}</span>
    </div>
  );
}
