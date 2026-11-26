"use client";

import { useId } from "react";
import type { ComponentPropsWithRef, ReactNode } from "react";

import { cn } from "@/lib/cn";

export interface InputProps extends ComponentPropsWithRef<"input"> {
  label?: string;
  hint?: string;
  error?: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  containerClassName?: string;
}

export function Input({
  label,
  hint,
  error,
  leadingIcon,
  trailingIcon,
  id,
  className,
  containerClassName,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const hasMessage = Boolean(error || hint);
  const describedBy =
    [ariaDescribedBy, hasMessage ? messageId : null].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className={cn("w-full", containerClassName)}>
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-2 block text-label-lg text-text"
        >
          {label}
        </label>
      ) : null}

      <div className="relative">
        {leadingIcon ? (
          <span
            aria-hidden
            className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-text-subtle"
          >
            {leadingIcon}
          </span>
        ) : null}

        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            "min-h-field w-full rounded-base border bg-field px-4 text-body-md text-text transition-[border-color,box-shadow] duration-150 placeholder:text-text-muted focus:border-primary focus:ring-[3px] focus:ring-focus-ring focus:outline-none disabled:cursor-not-allowed disabled:opacity-60",
            leadingIcon && "ps-11",
            trailingIcon && "pe-11",
            error
              ? "border-danger focus:border-danger focus:ring-danger/15"
              : "border-border-strong",
            className,
          )}
          {...props}
        />

        {trailingIcon ? (
          <span
            aria-hidden
            className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-text-subtle"
          >
            {trailingIcon}
          </span>
        ) : null}
      </div>

      {hasMessage ? (
        <p
          id={messageId}
          className={cn(
            "mt-1.5 text-body-sm",
            error ? "text-danger-strong" : "text-text-muted",
          )}
        >
          {error ?? hint}
        </p>
      ) : null}
    </div>
  );
}
