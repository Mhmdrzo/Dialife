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
