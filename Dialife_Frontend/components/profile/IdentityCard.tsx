"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  CalendarDays,
  Check,
  Droplet,
  Hospital,
  Mars,
  Pencil,
  Save,
  UserRound,
  Venus,
  X,
} from "lucide-react";

import {
  Badge,
  Button,
  Card,
  Heading,
  Input,
  Select,
  Text,
  Textarea,
} from "@/components/ui";
import { BLOOD_GROUPS, JALALI_MONTHS } from "@/config/profile";
import { toPersianDigits } from "@/lib/format";
import {
  calculateAge,
  getJalaliMonthDays,
  getTodayJalali,
  parseJalaliDate,
  splitBirthDateInput,
} from "@/lib/jalali";
import type { PatientPractitioner, PatientProfile } from "@/types/patient";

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

function getBloodGroupLabel(bloodGroup: string | null): string {
  if (!bloodGroup) {
    return "ثبت نشده";
  }

  const rh = bloodGroup.endsWith("-") ? "منفی" : "مثبت";

  return `${bloodGroup} (${rh})`;
}

function getDialysisStartLabel(value?: string | null): string {
  if (!value) {
    return "ثبت نشده";
  }

  const parts = parseJalaliDate(value);

  if (!parts) {
    return toPersianDigits(value);
  }

  const today = getTodayJalali();
  const monthLabel = JALALI_MONTHS[parts.month - 1]?.label;
  const yearLabel = toPersianDigits(parts.year);
  const startLabel = monthLabel ? `${monthLabel} ${yearLabel}` : yearLabel;

  let years = today.year - parts.year;

  if (
    today.month < parts.month ||
    (today.month === parts.month && today.day < parts.day)
  ) {
    years--;
  }

  return years > 0
    ? `${startLabel} (${toPersianDigits(years)}\u00A0سال)`
    : startLabel;
}

function InfoTile({
  label,
  value,
  icon,
}: {
  label: string;
  value: ReactNode;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-surface-container-low p-md">
      <div className="flex items-center justify-between gap-2">
        <Text variant="body-sm" tone="muted">
          {label}
        </Text>

        <span
          aria-hidden
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary-strong"
        >
          {icon}
        </span>
      </div>

      <Text
        variant="body-md"
        className="mt-1.5 font-bold sm:text-body-lg"
      >
        {value}
      </Text>
    </div>
  );
}

function PractitionerLine({
  label,
  practitioner,
}: {
  label: string;
  practitioner?: PatientPractitioner;
}) {
  const name = practitioner?.name?.trim() || "نامشخص";
  const specialty = practitioner?.specialty?.trim();

  return (
    <Text variant="body-md" className="text-center leading-6">
      <span className="font-semibold text-text">{label} : </span>
      <span>{name}</span>
      {specialty ? (
        <span className="text-text-muted"> ( {specialty} )</span>
      ) : null}
    </Text>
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

  function setBirthDatePart(part: "year" | "month" | "day", value: string) {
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

  const fullName = `${profile.firstName} ${profile.lastName}`.trim();
  const age = calculateAge(profile.birthDate);
  const genderLabel =
    profile.gender === "Female" ? "زن" : profile.gender === "Male" ? "مرد" : "";
  const GenderIcon =
    profile.gender === "Female"
      ? Venus
      : profile.gender === "Male"
        ? Mars
        : UserRound;

  if (isEditing) {
    return (
      <Card className="p-lg">
        <div className="flex items-center justify-between gap-md">
          <Heading as="h2" size="md">
            ویرایش اطلاعات فردی
          </Heading>

          <Button
            variant="ghost"
            size="icon"
            className="size-10"
            aria-label="بستن ویرایش"
            onClick={cancelEditing}
          >
            <X aria-hidden className="size-5" />
          </Button>
        </div>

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
              انصراف
            </Button>
          </div>
        </form>
      </Card>
    );
  }

  return (
    <Card className="p-lg">
      <div className="flex items-start gap-md">
        <div className="relative shrink-0">
          <span
            role="img"
            aria-label={genderLabel || "کاربر"}
            title={genderLabel || undefined}
            className="flex size-20 items-center justify-center rounded-full bg-primary-soft text-primary-strong ring-4 ring-surface"
          >
            <GenderIcon aria-hidden className="size-9" />
          </span>

          <span className="absolute -bottom-1 -end-1 flex size-7 items-center justify-center rounded-full bg-success text-on-primary ring-4 ring-surface">
            <Check aria-hidden className="size-4" strokeWidth={3} />
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <Heading as="h2" size="lg" className="truncate">
            {fullName}
          </Heading>

          <Text
            variant="body-sm"
            tone="muted"
            className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5"
          >
            <span>
              متولد {profile.birthDate ? toPersianDigits(profile.birthDate) : "ثبت نشده"}
            </span>

            {age !== null ? (
              <>
                <span aria-hidden>•</span>
                <span>{toPersianDigits(age)} ساله</span>
              </>
            ) : null}
          </Text>

          <span className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-full border border-primary-soft bg-primary-subtle px-3 py-1 text-label-md text-primary-strong">
            <span className="truncate">
              کدملی : {toPersianDigits(profile.nationalCode)}
            </span>
          </span>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="size-11 shrink-0 bg-surface-container-low text-primary-strong hover:bg-primary-soft"
          aria-label="ویرایش اطلاعات فردی"
          onClick={startEditing}
        >
          <Pencil aria-hidden className="size-5" />
        </Button>
      </div>

      <div className="mt-md grid grid-cols-2 gap-3">
        <InfoTile
          label="شروع دیالیز"
          value={getDialysisStartLabel(profile.dialysisStartDate)}
          icon={<CalendarDays className="size-5" />}
        />

        <InfoTile
          label="گروه خونی"
          value={getBloodGroupLabel(profile.bloodGroup)}
          icon={<Droplet className="size-5" />}
        />
      </div>

      <div className="mt-md rounded-lg border border-success-border/70 bg-success-soft/60 p-md">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-sm">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface text-primary-strong">
              <Hospital aria-hidden className="size-5" />
            </span>

            <Text variant="label-lg" className="truncate font-bold">
              {profile.dialysisCenter?.trim() || "بخش همودیالیز"}
            </Text>
          </div>

          <Badge variant="success" withDot>
            فعال
          </Badge>
        </div>

        <div className="mt-md space-y-1.5 border-t border-success-border/60 pt-md">
          <PractitionerLine label="پزشک معالج" practitioner={profile.doctor} />
          <PractitionerLine label="پرستار همراه" practitioner={profile.nurse} />
        </div>
      </div>
    </Card>
  );
}
