"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ChevronDown, KeyRound } from "lucide-react";

import { Alert, Button, Card, Heading, Input, Text } from "@/components/ui";
import { cn } from "@/lib/cn";

interface PasswordCardProps {
  hasPassword: boolean;
  isLoading: boolean;
  error: string | null;
  onSave: (password: string, confirmPassword: string) => Promise<boolean>;
  onClearError: () => void;
}

export function PasswordCard({
  hasPassword,
  isLoading,
  error,
  onSave,
  onClearError,
}: PasswordCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function toggleSection() {
    if (isOpen) {
      onClearError();
    }

    setIsOpen((open) => !open);
  }

  function handlePasswordChange(value: string) {
    setPassword(value);

    if (error) {
      onClearError();
    }
  }

  function handleConfirmPasswordChange(value: string) {
    setConfirmPassword(value);

    if (error) {
      onClearError();
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const didSave = await onSave(password, confirmPassword);

    if (didSave) {
      setPassword("");
      setConfirmPassword("");
    }
  }

  return (
    <Card className="mt-md p-lg">
      <div className="flex items-start justify-between gap-md">
        <div className="flex items-start gap-sm">
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-lg",
              hasPassword
                ? "bg-success-soft text-success-strong"
                : "bg-warning-soft text-warning-strong",
            )}
          >
            <KeyRound aria-hidden className="size-5" />
          </span>

          <div>
            <Heading as="h2" size="md">
              {hasPassword ? "تغییر رمز عبور" : "تعیین رمز عبور"}
            </Heading>

            <Text tone="muted" variant="body-sm" className="mt-1">
              {hasPassword
                ? "رمز عبور فعلی شما تنظیم شده است. برای تغییر، رمز عبور جدید را وارد کنید."
                : "هنوز رمز عبوری برای حساب خود تعیین نکرده‌اید. با تعیین آن می‌توانید بدون کد یک‌بار مصرف وارد شوید."}
            </Text>
          </div>
        </div>

        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="password-section"
          aria-label={isOpen ? "بستن بخش رمز عبور" : "باز کردن بخش رمز عبور"}
          onClick={toggleSection}
          className="flex size-9 shrink-0 items-center justify-center rounded-base border border-border-strong bg-surface text-text-muted transition-colors hover:border-primary hover:text-primary-strong focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring"
        >
          <ChevronDown
            aria-hidden
            className={cn(
              "size-5 transition-transform duration-200",
              isOpen && "rotate-180",
            )}
          />
        </button>
      </div>

      {isOpen ? (
        <form
          id="password-section"
          onSubmit={handleSubmit}
          className="mt-md space-y-4"
        >
          <Input
            label="رمز عبور جدید"
            type="password"
            value={password}
            onChange={(event) => handlePasswordChange(event.target.value)}
            autoComplete="new-password"
            leadingIcon={<KeyRound className="size-4" />}
            required
          />

          <Input
            label="تکرار رمز عبور جدید"
            type="password"
            value={confirmPassword}
            onChange={(event) =>
              handleConfirmPasswordChange(event.target.value)
            }
            autoComplete="new-password"
            leadingIcon={<KeyRound className="size-4" />}
            required
          />

          {error ? <Alert variant="error">{error}</Alert> : null}

          <Button type="submit" className="w-full" isLoading={isLoading}>
            {hasPassword ? "تغییر رمز عبور" : "ثبت رمز عبور"}
          </Button>
        </form>
      ) : null}
    </Card>
  );
}
