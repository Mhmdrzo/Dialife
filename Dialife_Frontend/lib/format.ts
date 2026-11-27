const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"] as const;

/**
 * Convert Latin or Arabic-Indic digits in a string to Persian glyphs.
 * Prefer `formatNumber` when the value is numeric, so separators and decimals
 * are localized too.
 */
export function toPersianDigits(input: string | number): string {
  return String(input)
    .replace(/[0-9]/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit)
    .replace(/[٠-٩]/g, (digit) => {
      const value = digit.charCodeAt(0) - 0x0660;
      return PERSIAN_DIGITS[value] ?? digit;
    });
}

export interface FormatNumberOptions extends Intl.NumberFormatOptions {
  locale?: string;
}

/** Locale-aware number formatting. Persian digits are the default. */
export function formatNumber(
  value: number,
  { locale = "fa-IR", ...options }: FormatNumberOptions = {},
): string {
  return new Intl.NumberFormat(locale, options).format(value);
}

/** Format a ratio (0–1) as a localized percentage. */
export function formatPercent(value: number, options: FormatNumberOptions = {}): string {
  return formatNumber(value, {
    style: "percent",
    maximumFractionDigits: 0,
    ...options,
  });
}

/** Format an ISO date as a Persian calendar date. Returns "" for invalid input. */
export function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

/** Convert an international Iranian mobile number (`+98…`) to local form. */
export function toLocalMobile(value: string): string {
  return value.startsWith("+98") ? `0${value.slice(3)}` : value;
}
