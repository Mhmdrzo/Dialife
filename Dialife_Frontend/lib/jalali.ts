import { toPersianDigits } from "@/lib/format";

export interface JalaliDateParts {
  year: number;
  month: number;
  day: number;
}

/** Split a stored `YYYY/MM/DD` Jalali date into its form segments. */
export function splitBirthDateInput(value: string) {
  const [year = "", month = "", day = ""] = value.split("/");

  return { year, month, day };
}

export function getJalaliMonthDays(month: string): number {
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

export function parseJalaliDate(value: string): JalaliDateParts | null {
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

export function getTodayJalali(): JalaliDateParts {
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

export function calculateAge(value: string | null): number | null {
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

export function formatBirthDateWithAge(value: string | null): string {
  if (!value) {
    return "ثبت نشده";
  }

  const formattedDate = toPersianDigits(value);
  const age = calculateAge(value);

  return age === null
    ? formattedDate
    : `${formattedDate} (${toPersianDigits(age)} سال)`;
}
