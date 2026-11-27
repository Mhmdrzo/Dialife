import { Mars, Smartphone, Venus } from "lucide-react";
import type { FormEventHandler, ReactNode } from "react";

import { Button, Input, Text } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { PatientGender } from "@/types/patient";

import { NewPasswordFields } from "./forms";

const genderOptions: Array<{
  value: PatientGender;
  label: string;
  Icon: typeof Venus;
}> = [
  { value: "Female", label: "زن", Icon: Venus },
  { value: "Male", label: "مرد", Icon: Mars },
];

export interface RegisterInfoFormProps {
  firstName: string;
  onFirstNameChange: (value: string) => void;
  lastName: string;
  onLastNameChange: (value: string) => void;
  gender: PatientGender | "";
  onGenderChange: (value: PatientGender) => void;
  nationalCode: string;
  onNationalCodeChange: (value: string) => void;
  mobileNumber: string;
  onMobileNumberChange: (value: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  isLoading: boolean;
}

export function RegisterInfoForm({
  firstName,
  onFirstNameChange,
  lastName,
  onLastNameChange,
  gender,
  onGenderChange,
  nationalCode,
  onNationalCodeChange,
  mobileNumber,
  onMobileNumberChange,
  onSubmit,
  isLoading,
}: RegisterInfoFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="نام"
          value={firstName}
          onChange={(event) => onFirstNameChange(event.target.value)}
          autoComplete="given-name"
          required
        />

        <Input
          label="نام خانوادگی"
          value={lastName}
          onChange={(event) => onLastNameChange(event.target.value)}
          autoComplete="family-name"
          required
        />
      </div>

      <fieldset>
        <legend className="mb-2 block text-label-lg text-text">جنسیت</legend>

        <div className="grid grid-cols-2 gap-2">
          {genderOptions.map(({ value, label, Icon }) => {
            const isSelected = gender === value;

            return (
              <button
                key={value}
                type="button"
                onClick={() => onGenderChange(value)}
                aria-pressed={isSelected}
                className={cn(
                  "flex min-h-control items-center justify-center gap-2 rounded-base border px-3 text-label-lg transition-colors",
                  isSelected
                    ? "border-primary bg-primary-subtle text-primary-strong"
                    : "border-border-strong bg-surface text-text-muted hover:border-primary/40",
                )}
              >
                <Icon aria-hidden className="size-4" />
                {label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <Input
        label="کد ملی"
        value={nationalCode}
        onChange={(event) => onNationalCodeChange(event.target.value)}
        placeholder="کد ملی ۱۰ رقمی"
        inputMode="numeric"
        autoComplete="off"
        maxLength={10}
        leadingIcon={<Smartphone className="size-4" />}
        required
      />

      <Input
        label="شماره همراه"
        value={mobileNumber}
        onChange={(event) => onMobileNumberChange(event.target.value)}
        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
        inputMode="tel"
        autoComplete="tel"
        leadingIcon={<Smartphone className="size-4" />}
        required
      />

      <Button type="submit" className="w-full" isLoading={isLoading}>
        دریافت کد تایید
      </Button>
    </form>
  );
}

export interface RegisterPasswordFormProps {
  description: ReactNode;
  password: string;
  onPasswordChange: (value: string) => void;
  confirmPassword: string;
  onConfirmPasswordChange: (value: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  isLoading: boolean;
  onSkip: () => void;
}

export function RegisterPasswordForm({
  description,
  password,
  onPasswordChange,
  confirmPassword,
  onConfirmPasswordChange,
  onSubmit,
  isLoading,
  onSkip,
}: RegisterPasswordFormProps) {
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
        required={false}
      />

      <Button type="submit" className="w-full" isLoading={isLoading}>
        ثبت رمز و ورود
      </Button>

      <Button
        type="button"
        variant="ghost"
        className="w-full"
        onClick={onSkip}
      >
        فعلاً رد کن و وارد شو
      </Button>
    </form>
  );
}
