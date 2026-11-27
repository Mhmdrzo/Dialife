import { KeyRound, Smartphone } from "lucide-react";
import type {
  ComponentPropsWithRef,
  FormEventHandler,
  ReactNode,
} from "react";

import { Button, Input, Text } from "@/components/ui";
import { cn } from "@/lib/cn";

type FormLinkTone = "primary" | "muted";

const formLinkTones: Record<FormLinkTone, string> = {
  primary: "text-primary-strong hover:underline",
  muted: "text-text-muted hover:text-primary-strong hover:underline",
};

export interface FormLinkProps extends ComponentPropsWithRef<"button"> {
  tone?: FormLinkTone;
}

/** Text-style action used inside auth forms (switch mode, resend, go back). */
export function FormLink({
  tone = "muted",
  className,
  type = "button",
  ...props
}: FormLinkProps) {
  return (
    <button
      type={type}
      className={cn(
        "text-label-lg disabled:opacity-50",
        formLinkTones[tone],
        className,
      )}
      {...props}
    />
  );
}

export function FormLinks({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      {children}
    </div>
  );
}

export interface IdentifierFormProps {
  description?: ReactNode;
  identifier: string;
  onIdentifierChange: (value: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  isLoading: boolean;
  submitLabel: string;
  footer?: ReactNode;
}

export function IdentifierForm({
  description,
  identifier,
  onIdentifierChange,
  onSubmit,
  isLoading,
  submitLabel,
  footer,
}: IdentifierFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {description ? (
        <Text tone="muted" variant="body-sm">
          {description}
        </Text>
      ) : null}

      <Input
        label="کد ملی یا شماره همراه"
        value={identifier}
        onChange={(event) => onIdentifierChange(event.target.value)}
        placeholder="مثلاً ۰۰۱۲۳۴۵۶۷۸"
        inputMode="numeric"
        autoComplete="username"
        leadingIcon={<Smartphone className="size-4" />}
        required
      />

      <Button type="submit" className="w-full" isLoading={isLoading}>
        {submitLabel}
      </Button>

      {footer}
    </form>
  );
}

export interface PasswordLoginFormProps {
  identifier: string;
  onIdentifierChange: (value: string) => void;
  password: string;
  onPasswordChange: (value: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  isLoading: boolean;
  footer?: ReactNode;
}

export function PasswordLoginForm({
  identifier,
  onIdentifierChange,
  password,
  onPasswordChange,
  onSubmit,
  isLoading,
  footer,
}: PasswordLoginFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input
        label="کد ملی یا شماره همراه"
        value={identifier}
        onChange={(event) => onIdentifierChange(event.target.value)}
        placeholder="مثلاً ۰۰۱۲۳۴۵۶۷۸"
        inputMode="numeric"
        autoComplete="username"
        leadingIcon={<Smartphone className="size-4" />}
        required
      />

      <Input
        label="رمز عبور"
        type="password"
        value={password}
        onChange={(event) => onPasswordChange(event.target.value)}
        autoComplete="current-password"
        leadingIcon={<KeyRound className="size-4" />}
        required
      />

      <Button type="submit" className="w-full" isLoading={isLoading}>
        ورود
      </Button>

      {footer}
    </form>
  );
}

export interface OtpFormProps {
  description: ReactNode;
  code: string;
  onCodeChange: (value: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  isLoading: boolean;
  submitLabel: string;
  onResend: () => void;
  onBack: () => void;
  backLabel: string;
}

export function OtpForm({
  description,
  code,
  onCodeChange,
  onSubmit,
  isLoading,
  submitLabel,
  onResend,
  onBack,
  backLabel,
}: OtpFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Text tone="muted" variant="body-sm">
        {description}
      </Text>

      <Input
        label="کد تایید"
        value={code}
        onChange={(event) => onCodeChange(event.target.value)}
        placeholder="کد ۴ تا ۶ رقمی"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        leadingIcon={<KeyRound className="size-4" />}
        required
      />

      <Button type="submit" className="w-full" isLoading={isLoading}>
        {submitLabel}
      </Button>

      <FormLinks>
        <FormLink onClick={onBack}>{backLabel}</FormLink>
        <FormLink
          tone="primary"
          onClick={onResend}
          disabled={isLoading}
        >
          ارسال مجدد کد
        </FormLink>
      </FormLinks>
    </form>
  );
}

export interface NewPasswordFieldsProps {
  password: string;
  onPasswordChange: (value: string) => void;
  confirmPassword: string;
  onConfirmPasswordChange: (value: string) => void;
  passwordLabel?: string;
  confirmPasswordLabel?: string;
  required?: boolean;
}

export function NewPasswordFields({
  password,
  onPasswordChange,
  confirmPassword,
  onConfirmPasswordChange,
  passwordLabel = "رمز عبور",
  confirmPasswordLabel = "تکرار رمز عبور",
  required = true,
}: NewPasswordFieldsProps) {
  return (
    <>
      <Input
        label={passwordLabel}
        type="password"
        value={password}
        onChange={(event) => onPasswordChange(event.target.value)}
        autoComplete="new-password"
        leadingIcon={<KeyRound className="size-4" />}
        required={required}
      />

      <Input
        label={confirmPasswordLabel}
        type="password"
        value={confirmPassword}
        onChange={(event) => onConfirmPasswordChange(event.target.value)}
        autoComplete="new-password"
        leadingIcon={<KeyRound className="size-4" />}
        required={required}
      />
    </>
  );
}

export interface ResetPasswordFormProps {
  description: ReactNode;
  password: string;
  onPasswordChange: (value: string) => void;
  confirmPassword: string;
  onConfirmPasswordChange: (value: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  isLoading: boolean;
  onBack: () => void;
}

export function ResetPasswordForm({
  description,
  password,
  onPasswordChange,
  confirmPassword,
  onConfirmPasswordChange,
  onSubmit,
  isLoading,
  onBack,
}: ResetPasswordFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Text tone="muted" variant="body-sm">
        {description}
      </Text>

      <NewPasswordFields
        password={password}
        onPasswordChange={onPasswordChange}
        confirmPassword={confirmPassword}
        onConfirmPasswordChange={onConfirmPasswordChange}
        passwordLabel="رمز عبور جدید"
        confirmPasswordLabel="تکرار رمز عبور جدید"
      />

      <Button type="submit" className="w-full" isLoading={isLoading}>
        ثبت رمز عبور و ورود
      </Button>

      <FormLink onClick={onBack}>بازگشت به ورود</FormLink>
    </form>
  );
}
