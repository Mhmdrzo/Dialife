"use client";

import { useId } from "react";
import type { ComponentPropsWithRef, ReactNode } from "react";

import { cn } from "@/lib/cn";

const fieldBase =
  "w-full rounded-base border bg-field text-body-md text-text transition-[border-color,box-shadow] duration-150 placeholder:text-text-muted focus:border-primary focus:ring-[3px] focus:ring-focus-ring focus:outline-none disabled:cursor-not-allowed disabled:opacity-60";

function fieldBorderClass(error?: string): string {
  return error
    ? "border-danger focus:border-danger focus:ring-danger/15"
    : "border-border-strong";
}

interface FieldMeta {
  inputId: string;
  messageId: string;
  hasMessage: boolean;
  describedBy: string | undefined;
}

/** Resolve the ids and aria wiring shared by all form controls. */
function useFieldMeta(
  id: string | undefined,
  error: string | undefined,
  hint: string | undefined,
  ariaDescribedBy: string | undefined,
): FieldMeta {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const hasMessage = Boolean(error || hint);
  const describedBy =
    [ariaDescribedBy, hasMessage ? messageId : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return { inputId, messageId, hasMessage, describedBy };
}

function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-label-lg text-text">
      {children}
    </label>
  );
}

function FieldMessage({
  id,
  error,
  hint,
}: {
  id: string;
  error?: string;
  hint?: string;
}) {
  return (
    <p
      id={id}
      className={cn(
        "mt-1.5 text-body-sm",
        error ? "text-danger-strong" : "text-text-muted",
      )}
    >
      {error ?? hint}
    </p>
  );
}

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
  const { inputId, messageId, hasMessage, describedBy } = useFieldMeta(
    id,
    error,
    hint,
    ariaDescribedBy,
  );

  return (
    <div className={cn("w-full", containerClassName)}>
      {label ? <FieldLabel htmlFor={inputId}>{label}</FieldLabel> : null}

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
            "min-h-field px-4",
            fieldBase,
            leadingIcon && "ps-11",
            trailingIcon && "pe-11",
            fieldBorderClass(error),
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
        <FieldMessage id={messageId} error={error} hint={hint} />
      ) : null}
    </div>
  );
}

export interface SelectProps extends ComponentPropsWithRef<"select"> {
  label?: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

export function Select({
  label,
  hint,
  error,
  id,
  className,
  containerClassName,
  "aria-describedby": ariaDescribedBy,
  children,
  ...props
}: SelectProps) {
  const { inputId, messageId, hasMessage, describedBy } = useFieldMeta(
    id,
    error,
    hint,
    ariaDescribedBy,
  );

  return (
    <div className={cn("w-full", containerClassName)}>
      {label ? <FieldLabel htmlFor={inputId}>{label}</FieldLabel> : null}

      <select
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn("min-h-field px-3", fieldBase, fieldBorderClass(error), className)}
        {...props}
      >
        {children}
      </select>

      {hasMessage ? (
        <FieldMessage id={messageId} error={error} hint={hint} />
      ) : null}
    </div>
  );
}

export interface TextareaProps extends ComponentPropsWithRef<"textarea"> {
  label?: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

export function Textarea({
  label,
  hint,
  error,
  id,
  className,
  containerClassName,
  "aria-describedby": ariaDescribedBy,
  ...props
}: TextareaProps) {
  const { inputId, messageId, hasMessage, describedBy } = useFieldMeta(
    id,
    error,
    hint,
    ariaDescribedBy,
  );

  return (
    <div className={cn("w-full", containerClassName)}>
      {label ? <FieldLabel htmlFor={inputId}>{label}</FieldLabel> : null}

      <textarea
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          "resize-none px-4 py-3",
          fieldBase,
          fieldBorderClass(error),
          className,
        )}
        {...props}
      />

      {hasMessage ? (
        <FieldMessage id={messageId} error={error} hint={hint} />
      ) : null}
    </div>
  );
}
