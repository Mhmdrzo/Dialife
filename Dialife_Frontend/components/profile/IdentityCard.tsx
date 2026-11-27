"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  CalendarDays,
  Droplet,
  Pencil,
  Save,
  Smartphone,
  X,
} from "lucide-react";

import {
  Button,
  Card,
  Heading,
  Input,
  Select,
  Text,
  Textarea,
} from "@/components/ui";
import { BLOOD_GROUPS, JALALI_MONTHS } from "@/config/profile";
import { cn } from "@/lib/cn";
import { toLocalMobile, toPersianDigits } from "@/lib/format";
import {
  formatBirthDateWithAge,
  getJalaliMonthDays,
  getTodayJalali,
  splitBirthDateInput,
} from "@/lib/jalali";
import type { PatientProfile } from "@/types/patient";

import type { ProfileFormValues } from "./use-patient-profile";

interface IdentityCardProps {
  profile: PatientProfile;
  isLoading: boolean;
  onSave: (values: ProfileFormValues) => Promise<boolean>;
  onStartEditing: () => void;
  onCancelEditing: () => void;
}

function toFormValues(profile: PatientProfile): ProfileFormValues {
  return {
    firstName: profile.firstName,
    lastName: profile.lastName,
    birthDate: profile.birthDate ?? "",
    bloodGroup: profile.bloodGroup ?? "",
    address: profile.address ?? "",
  };
}

function InfoTile({
  label,
  value,
  className,
}: {
  label: string;
  value: ReactNode;
  className?: string;
}) {
  const isEmpty =
    value === null ||
    value === undefined ||
    (typeof value === "string" && value.trim() === "");

  return (
    <div className={cn("rounded-base bg-surface-container-low px-3 py-2.5", className)}>
      <Text variant="body-sm" tone="subtle">
        {label}
      </Text>
      <Text className="mt-1 break-words">
        {isEmpty ? "ثبت نشده" : value}
      </Text>
    </div>
  );
}

export function IdentityCard({
  profile,
  isLoading,
  onSave,
  onStartEditing,
  onCancelEditing,
}: IdentityCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<ProfileFormValues>(() =>
    toFormValues(profile),
  );

  function startEditing() {
    setForm(toFormValues(profile));
    setIsEditing(true);
    onStartEditing();
  }

  function cancelEditing() {
    setForm(toFormValues(profile));
    setIsEditing(false);
    onCancelEditing();
  }

  function setBirthDatePart(
    part: "year" | "month" | "day",
    value: string,
  ) {
    setForm((current) => {
      const parts = splitBirthDateInput(current.birthDate);
      const next = { ...parts, [part]: value };
      const maxDay = getJalaliMonthDays(next.month);

      if (next.day && Number(next.day) > maxDay) {
        next.day = String(maxDay).padStart(2, "0");
      }

      return {
        ...current,
        birthDate: `${next.year}/${next.month}/${next.day}`,
      };
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const didSave = await onSave(form);

    if (didSave) {
      setIsEditing(false);
    }
  }

  const birthDateParts = splitBirthDateInput(form.birthDate);
  const currentJalaliYear = getTodayJalali().year;
  const birthYears = Array.from(
    { length: currentJalaliYear - 1300 + 1 },
    (_, index) => currentJalaliYear - index,
  );
  const birthDays = Array.from(
    { length: getJalaliMonthDays(birthDateParts.month) },
    (_, index) => String(index + 1).padStart(2, "0"),
  );

  return (
    <Card className="mt-md p-lg">
      <div className="flex items-center justify-between gap-md">
        <div className="flex items-center gap-sm">
          <span className="h-5 w-1 rounded-full bg-primary" />
          <Heading as="h2" size="md">
            اطلاعات هویتی و فردی
          </Heading>
        </div>

        {!isEditing ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-primary-strong"
            onClick={startEditing}
          >
            <Pencil aria-hidden className="size-4" />
            ویرایش
          </Button>
        ) : null}
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit} className="mt-md space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="نام"
              value={form.firstName}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  firstName: event.target.value,
                }))
              }
              autoComplete="given-name"
              required
            />

            <Input
              label="نام خانوادگی"
              value={form.lastName}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  lastName: event.target.value,
                }))
              }
              autoComplete="family-name"
              required
            />
          </div>

          <fieldset>
            <legend className="mb-2 block text-label-lg text-text">
              تاریخ تولد (شمسی)
            </legend>

            <div className="grid grid-cols-3 gap-2">
              <Select
                aria-label="روز تولد"
                value={birthDateParts.day}
                onChange={(event) =>
                  setBirthDatePart("day", event.target.value)
                }
              >
                <option value="">روز</option>
                {birthDays.map((day) => (
                  <option key={day} value={day}>
                    {toPersianDigits(day)}
                  </option>
                ))}
              </Select>

              <Select
                aria-label="ماه تولد"
                value={birthDateParts.month}
                onChange={(event) =>
                  setBirthDatePart("month", event.target.value)
                }
              >
                <option value="">ماه</option>
                {JALALI_MONTHS.map((month) => (
                  <option key={month.value} value={month.value}>
                    {month.label}
                  </option>
                ))}
              </Select>

              <Select
                aria-label="سال تولد"
                value={birthDateParts.year}
                onChange={(event) =>
                  setBirthDatePart("year", event.target.value)
                }
              >
                <option value="">سال</option>
                {birthYears.map((year) => (
                  <option key={year} value={year}>
                    {toPersianDigits(year)}
                  </option>
                ))}
              </Select>
            </div>
          </fieldset>

          <Select
            label="گروه خونی"
            className="px-4"
            value={form.bloodGroup}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                bloodGroup: event.target.value,
              }))
            }
          >
            <option value="">انتخاب کنید</option>
            {BLOOD_GROUPS.map((bloodGroup) => (
              <option key={bloodGroup} value={bloodGroup}>
                {bloodGroup}
              </option>
            ))}
          </Select>

          <Textarea
            label="آدرس"
            rows={3}
            maxLength={500}
            value={form.address}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                address: event.target.value,
              }))
            }
            placeholder="استان، شهر، خیابان، کوچه و پلاک"
          />

          <div className="flex gap-2">
            <Button type="submit" className="flex-1" isLoading={isLoading}>
              <Save aria-hidden className="size-4" />
              ذخیره اطلاعات
            </Button>

            <Button type="button" variant="outline" onClick={cancelEditing}>
              <X aria-hidden className="size-4" />
              انصراف
            </Button>
          </div>
        </form>
      ) : (
        <div className="mt-md grid grid-cols-2 gap-3">
          <InfoTile label="نام" value={profile.firstName} />
          <InfoTile label="نام خانوادگی" value={profile.lastName} />

          <InfoTile label="کد ملی" value={profile.nationalCode} />
          <InfoTile
            label="تاریخ تولد (سن)"
            value={
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays
                  aria-hidden
                  className="size-4 text-text-subtle"
                />
                {formatBirthDateWithAge(profile.birthDate)}
              </span>
            }
          />

          <InfoTile
            label="شماره همراه"
            value={
              <span className="inline-flex items-center gap-1.5">
                <Smartphone aria-hidden className="size-4 text-text-subtle" />
                {toLocalMobile(profile.mobileNumber)}
              </span>
            }
          />
          <InfoTile
            label="گروه خونی"
            value={
              <span className="inline-flex items-center gap-1.5">
                <Droplet aria-hidden className="size-4 text-danger" />
                {profile.bloodGroup}
              </span>
            }
          />

          <InfoTile
            label="آدرس"
            value={profile.address}
            className="col-span-2"
          />
        </div>
      )}
    </Card>
  );
}
