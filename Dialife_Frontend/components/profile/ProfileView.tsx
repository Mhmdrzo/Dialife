"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Droplet,
  KeyRound,
  LogOut,
  Mars,
  Pencil,
  Save,
  Smartphone,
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
  Text,
} from "@/components/ui";
import { ApiError, apiGet, apiPost, getApiErrorMessage } from "@/lib/api";
import {
  clearPatientAuth,
  getPatientAuth,
  savePatientAuth,
} from "@/lib/auth";
import { cn } from "@/lib/cn";
import { toPersianDigits } from "@/lib/format";
import type { PatientAuth, PatientProfile } from "@/types/patient";

const BLOOD_GROUPS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
] as const;

const JALALI_MONTHS = [
  { value: "01", label: "فروردین" },
  { value: "02", label: "اردیبهشت" },
  { value: "03", label: "خرداد" },
  { value: "04", label: "تیر" },
  { value: "05", label: "مرداد" },
  { value: "06", label: "شهریور" },
  { value: "07", label: "مهر" },
  { value: "08", label: "آبان" },
  { value: "09", label: "آذر" },
  { value: "10", label: "دی" },
  { value: "11", label: "بهمن" },
  { value: "12", label: "اسفند" },
] as const;

function toLocalMobile(value: string): string {
  return value.startsWith("+98") ? `0${value.slice(3)}` : value;
}

interface JalaliDateParts {
  year: number;
  month: number;
  day: number;
}

function splitBirthDateInput(value: string) {
  const [year = "", month = "", day = ""] = value.split("/");

  return { year, month, day };
}

function getJalaliMonthDays(month: string): number {
  const monthNumber = Number(month);

  if (!monthNumber) {
    return 31;
  }

  if (monthNumber <= 6) {
    return 31;
  }

  if (monthNumber <= 11) {
    return 30;
  }

  // Esfand has 29 or 30 days. The backend validates the exact date.
  return 30;
}

function parseJalaliDate(value: string): JalaliDateParts | null {
  const parts = value.split("/").map(Number);

  if (parts.length !== 3 || parts.some((part) => Number.isNaN(part))) {
    return null;
  }

  return {
    year: parts[0]!,
    month: parts[1]!,
    day: parts[2]!,
  };
}

function getTodayJalali(): JalaliDateParts {
  const formatter = new Intl.DateTimeFormat("fa-IR-u-nu-latn", {
    calendar: "persian",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });

  const parts = formatter.formatToParts(new Date());
  const getPart = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);

  return {
    year: getPart("year"),
    month: getPart("month"),
    day: getPart("day"),
  };
}

function formatBirthDate(value: string | null): string {
  if (!value) {
    return "ثبت نشده";
  }

  return toPersianDigits(value);
}

function calculateAge(value: string | null): number | null {
  if (!value) {
    return null;
  }

  const birthDate = parseJalaliDate(value);

  if (!birthDate) {
    return null;
  }

  const today = getTodayJalali();
  let age = today.year - birthDate.year;

  if (
    today.month < birthDate.month ||
    (today.month === birthDate.month && today.day < birthDate.day)
  ) {
    age--;
  }

  return age >= 0 ? age : null;
}

function formatBirthDateWithAge(value: string | null): string {
  const formattedDate = formatBirthDate(value);
  const age = calculateAge(value);

  return age === null
    ? formattedDate
    : `${formattedDate} (${toPersianDigits(age)} سال)`;
}

function toEditForm(profile: PatientProfile) {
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
    <div
      className={cn(
        "rounded-base bg-surface-container-low px-3 py-2.5",
        className,
      )}
    >
      <Text variant="body-sm" tone="subtle">
        {label}
      </Text>
      <Text className="mt-1 break-words">
        {isEmpty ? "ثبت نشده" : value}
      </Text>
    </div>
  );
}

export function ProfileView() {
  const router = useRouter();

  const [auth, setAuth] = useState<PatientAuth | null>(null);
  const [profile, setProfile] = useState<PatientProfile | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [editForm, setEditForm] = useState({
    firstName: "",
    lastName: "",
    birthDate: "",
    bloodGroup: "",
    address: "",
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadProfile() {
      const storedAuth = getPatientAuth();

      if (!storedAuth) {
        router.replace("/");
        return;
      }

      try {
        const data = await apiGet<PatientProfile>("/Patients/GetProfile", {
          signal: controller.signal,
          headers: {
            Authorization: `Bearer ${storedAuth.token}`,
          },
        });

        setAuth(storedAuth);
        setProfile(data);
        setEditForm(toEditForm(data));
      } catch (requestError) {
        if (controller.signal.aborted) {
          return;
        }

        if (requestError instanceof ApiError && requestError.status === 401) {
          clearPatientAuth();
          router.replace("/");
          return;
        }

        setError(getApiErrorMessage(requestError));
      } finally {
        if (!controller.signal.aborted) {
          setIsReady(true);
        }
      }
    }

    void loadProfile();

    return () => controller.abort();
  }, [router]);

  function handleLogout() {
    clearPatientAuth();
    router.replace("/");
  }

  function startEditing() {
    if (!profile) {
      return;
    }

    setEditForm(toEditForm(profile));
    setIsEditing(true);
    setError(null);
    setNotice(null);
  }

  function cancelEditing() {
    if (profile) {
      setEditForm(toEditForm(profile));
    }

    setIsEditing(false);
    setError(null);
  }

  function setBirthDatePart(part: "year" | "month" | "day", value: string) {
    setEditForm((form) => {
      const current = splitBirthDateInput(form.birthDate);
      const next = { ...current, [part]: value };
      const maxDay = getJalaliMonthDays(next.month);

      if (next.day && Number(next.day) > maxDay) {
        next.day = String(maxDay).padStart(2, "0");
      }

      return {
        ...form,
        birthDate: `${next.year}/${next.month}/${next.day}`,
      };
    });
  }

  async function handleUpdateProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setNotice(null);

    if (!auth) {
      return;
    }

    if (!editForm.firstName.trim() || !editForm.lastName.trim()) {
      setError("نام و نام خانوادگی الزامی است.");
      return;
    }

    const birthDateParts = splitBirthDateInput(editForm.birthDate);
    const hasBirthDate = Boolean(
      birthDateParts.year || birthDateParts.month || birthDateParts.day,
    );

    if (
      hasBirthDate &&
      (!birthDateParts.year || !birthDateParts.month || !birthDateParts.day)
    ) {
      setError("سال، ماه و روز تولد را کامل انتخاب کنید.");
      return;
    }

    const birthDate = hasBirthDate
      ? `${birthDateParts.year}/${birthDateParts.month}/${birthDateParts.day}`
      : null;

    setIsLoading(true);

    try {
      const updatedProfile = await apiPost<PatientProfile>(
        "/Patients/UpdateProfile",
        {
          firstName: editForm.firstName.trim(),
          lastName: editForm.lastName.trim(),
          birthDate,
          bloodGroup: editForm.bloodGroup || null,
          address: editForm.address.trim() || null,
        },
        {
          headers: {
            Authorization: `Bearer ${auth.token}`,
          },
        },
      );

      const updatedAuth = {
        ...auth,
        firstName: updatedProfile.firstName,
        lastName: updatedProfile.lastName,
        gender: updatedProfile.gender,
        hasPassword: updatedProfile.hasPassword,
      };

      setProfile(updatedProfile);
      setEditForm(toEditForm(updatedProfile));
      setAuth(updatedAuth);
      savePatientAuth(updatedAuth);
      setIsEditing(false);
      setNotice("اطلاعات شما با موفقیت ذخیره شد.");
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setNotice(null);

    if (!auth || !profile) {
      return;
    }

    if (!password || !confirmPassword) {
      setError("برای ثبت رمز عبور، هر دو فیلد را پر کنید.");
      return;
    }

    if (password !== confirmPassword) {
      setError("تکرار رمز عبور با رمز عبور مطابقت ندارد.");
      return;
    }

    setIsLoading(true);

    try {
      await apiPost<unknown>(
        "/Patients/SetPassword",
        { password },
        {
          headers: {
            Authorization: `Bearer ${auth.token}`,
          },
        },
      );

      const updatedProfile = { ...profile, hasPassword: true };
      const updatedAuth = { ...auth, hasPassword: true };

      setProfile(updatedProfile);
      setAuth(updatedAuth);
      savePatientAuth(updatedAuth);
      setPassword("");
      setConfirmPassword("");
      setNotice(
        profile.hasPassword
          ? "رمز عبور شما با موفقیت تغییر کرد."
          : "رمز عبور شما با موفقیت ثبت شد.",
      );
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setIsLoading(false);
    }
  }

  if (!isReady || !auth || !profile) {
    return (
      <section className="py-6" aria-busy>
        <Card className="animate-pulse p-lg">
          <div className="mx-auto size-24 rounded-full bg-surface-strong" />
          <div className="mx-auto mt-md h-6 w-40 rounded-base bg-surface-strong" />
          <div className="mx-auto mt-2 h-4 w-24 rounded-base bg-surface-muted" />
        </Card>
        <Card className="mt-md animate-pulse p-lg">
          <div className="h-5 w-48 rounded-base bg-surface-strong" />
          <div className="mt-md grid grid-cols-2 gap-3">
            <div className="h-16 rounded-base bg-surface-muted" />
            <div className="h-16 rounded-base bg-surface-muted" />
            <div className="h-16 rounded-base bg-surface-muted" />
            <div className="h-16 rounded-base bg-surface-muted" />
          </div>
        </Card>
      </section>
    );
  }

  const fullName = `${profile.firstName} ${profile.lastName}`.trim();
  const GenderIcon =
    profile.gender === "Female"
      ? Venus
      : profile.gender === "Male"
        ? Mars
        : UserRound;
  const genderLabel =
    profile.gender === "Female" ? "زن" : profile.gender === "Male" ? "مرد" : "";

  const birthDateParts = splitBirthDateInput(editForm.birthDate);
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
    <section className="py-6">
      <Card className="overflow-hidden">
        <div className="bg-linear-to-b from-surface-container-low via-surface to-surface px-lg pb-lg pt-xl text-center">
          <span
            role="img"
            aria-label={genderLabel || "کاربر"}
            title={genderLabel || undefined}
            className="mx-auto flex size-24 items-center justify-center rounded-full bg-primary-soft text-primary-strong shadow-level-1 ring-4 ring-surface"
          >
            <GenderIcon aria-hidden className="size-11" />
          </span>

          <Heading as="h1" size="lg" className="mt-md">
            {fullName}
          </Heading>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
            <Badge variant="success" withDot>
              بیمار دیالیز
            </Badge>

            {genderLabel ? <Badge variant="neutral">{genderLabel}</Badge> : null}
          </div>
        </div>
      </Card>

      {error ? (
        <div
          role="alert"
          className="mt-md flex items-start gap-2 rounded-base border border-danger-border bg-danger-soft px-3 py-2.5 text-danger-strong"
        >
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
          <Text as="span" variant="body-sm" tone="danger">
            {error}
          </Text>
        </div>
      ) : null}

      {notice ? (
        <div className="mt-md flex items-start gap-2 rounded-base border border-success-border bg-success-soft px-3 py-2.5 text-success-strong">
          <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0" />
          <Text as="span" variant="body-sm" tone="success">
            {notice}
          </Text>
        </div>
      ) : null}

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
          <form onSubmit={handleUpdateProfile} className="mt-md space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="نام"
                value={editForm.firstName}
                onChange={(event) =>
                  setEditForm((form) => ({
                    ...form,
                    firstName: event.target.value,
                  }))
                }
                autoComplete="given-name"
                required
              />

              <Input
                label="نام خانوادگی"
                value={editForm.lastName}
                onChange={(event) =>
                  setEditForm((form) => ({
                    ...form,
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
                <select
                  aria-label="روز تولد"
                  value={birthDateParts.day}
                  onChange={(event) =>
                    setBirthDatePart("day", event.target.value)
                  }
                  className="min-h-field w-full rounded-base border border-border-strong bg-field px-3 text-body-md text-text focus:border-primary focus:ring-[3px] focus:ring-focus-ring focus:outline-none"
                >
                  <option value="">روز</option>
                  {birthDays.map((day) => (
                    <option key={day} value={day}>
                      {toPersianDigits(day)}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="ماه تولد"
                  value={birthDateParts.month}
                  onChange={(event) =>
                    setBirthDatePart("month", event.target.value)
                  }
                  className="min-h-field w-full rounded-base border border-border-strong bg-field px-3 text-body-md text-text focus:border-primary focus:ring-[3px] focus:ring-focus-ring focus:outline-none"
                >
                  <option value="">ماه</option>
                  {JALALI_MONTHS.map((month) => (
                    <option key={month.value} value={month.value}>
                      {month.label}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="سال تولد"
                  value={birthDateParts.year}
                  onChange={(event) =>
                    setBirthDatePart("year", event.target.value)
                  }
                  className="min-h-field w-full rounded-base border border-border-strong bg-field px-3 text-body-md text-text focus:border-primary focus:ring-[3px] focus:ring-focus-ring focus:outline-none"
                >
                  <option value="">سال</option>
                  {birthYears.map((year) => (
                    <option key={year} value={year}>
                      {toPersianDigits(year)}
                    </option>
                  ))}
                </select>
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="blood-group"
                className="mb-2 block text-label-lg text-text"
              >
                گروه خونی
              </label>
              <select
                id="blood-group"
                value={editForm.bloodGroup}
                onChange={(event) =>
                  setEditForm((form) => ({
                    ...form,
                    bloodGroup: event.target.value,
                  }))
                }
                className="min-h-field w-full rounded-base border border-border-strong bg-field px-4 text-body-md text-text focus:border-primary focus:ring-[3px] focus:ring-focus-ring focus:outline-none"
              >
                <option value="">انتخاب کنید</option>
                {BLOOD_GROUPS.map((bloodGroup) => (
                  <option key={bloodGroup} value={bloodGroup}>
                    {bloodGroup}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="patient-address"
                className="mb-2 block text-label-lg text-text"
              >
                آدرس
              </label>
              <textarea
                id="patient-address"
                rows={3}
                maxLength={500}
                value={editForm.address}
                onChange={(event) =>
                  setEditForm((form) => ({
                    ...form,
                    address: event.target.value,
                  }))
                }
                className="w-full resize-none rounded-base border border-border-strong bg-field px-4 py-3 text-body-md text-text placeholder:text-text-muted focus:border-primary focus:ring-[3px] focus:ring-focus-ring focus:outline-none"
                placeholder="استان، شهر، خیابان، کوچه و پلاک"
              />
            </div>

            <div className="flex gap-2">
              <Button
                type="submit"
                className="flex-1"
                isLoading={isLoading}
              >
                <Save aria-hidden className="size-4" />
                ذخیره اطلاعات
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={cancelEditing}
              >
                <X aria-hidden className="size-4" />
                انصراف
              </Button>
            </div>
          </form>
        ) : (
          <div className="mt-md grid grid-cols-2 gap-3">
            <InfoTile label="نام" value={profile.firstName} />
            <InfoTile label="نام خانوادگی" value={profile.lastName} />

            <InfoTile
              label="کد ملی"
              value={profile.nationalCode}
            />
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
                  <Smartphone
                    aria-hidden
                    className="size-4 text-text-subtle"
                  />
                  {toLocalMobile(profile.mobileNumber)}
                </span>
              }
            />
            <InfoTile
              label="گروه خونی"
              value={
                <span className="inline-flex items-center gap-1.5">
                  <Droplet
                    aria-hidden
                    className="size-4 text-danger"
                  />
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

      <Card className="mt-md p-lg">
        <div className="flex items-start justify-between gap-md">
          <div className="flex items-start gap-sm">
            <span
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-lg",
                profile.hasPassword
                  ? "bg-success-soft text-success-strong"
                  : "bg-warning-soft text-warning-strong",
              )}
            >
              <KeyRound aria-hidden className="size-5" />
            </span>

            <div>
              <Heading as="h2" size="md">
                {profile.hasPassword ? "تغییر رمز عبور" : "تعیین رمز عبور"}
              </Heading>

              <Text tone="muted" variant="body-sm" className="mt-1">
                {profile.hasPassword
                  ? "رمز عبور فعلی شما تنظیم شده است. برای تغییر، رمز عبور جدید را وارد کنید."
                  : "هنوز رمز عبوری برای حساب خود تعیین نکرده‌اید. با تعیین آن می‌توانید بدون کد یک‌بار مصرف وارد شوید."}
              </Text>
            </div>
          </div>

          <button
            type="button"
            aria-expanded={isPasswordOpen}
            aria-controls="password-section"
            aria-label={isPasswordOpen ? "بستن بخش رمز عبور" : "باز کردن بخش رمز عبور"}
            onClick={() => setIsPasswordOpen((isOpen) => !isOpen)}
            className="flex size-9 shrink-0 items-center justify-center rounded-base border border-border-strong bg-surface text-text-muted transition-colors hover:border-primary hover:text-primary-strong focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring"
          >
            <ChevronDown
              aria-hidden
              className={cn(
                "size-5 transition-transform duration-200",
                isPasswordOpen && "rotate-180",
              )}
            />
          </button>
        </div>

        {isPasswordOpen ? (
          <form
            id="password-section"
            onSubmit={handleSetPassword}
            className="mt-md space-y-4"
          >
            <Input
              label="رمز عبور جدید"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="new-password"
              leadingIcon={<KeyRound className="size-4" />}
              required
            />

            <Input
              label="تکرار رمز عبور جدید"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              autoComplete="new-password"
              leadingIcon={<KeyRound className="size-4" />}
              required
            />

            <Button type="submit" className="w-full" isLoading={isLoading}>
              {profile.hasPassword ? "تغییر رمز عبور" : "ثبت رمز عبور"}
            </Button>
          </form>
        ) : null}
      </Card>

      <Button
        type="button"
        variant="outline"
        className="mt-md w-full border-danger-border text-danger-strong hover:border-danger hover:text-danger-strong"
        onClick={handleLogout}
      >
        <LogOut aria-hidden className="size-4" />
        خروج از حساب
      </Button>
    </section>
  );
}
