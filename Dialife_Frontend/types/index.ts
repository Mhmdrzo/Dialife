export type Direction = "rtl" | "ltr";

export interface LocaleConfig {
  /** BCP 47 locale used for `Intl` formatting. */
  locale: string;
  /** Value for the `lang` attribute. */
  lang: string;
  direction: Direction;
  label: string;
}

export interface SiteConfig {
  name: string;
  nameFa: string;
  tagline: string;
  description: string;
  defaultLocale: LocaleConfig;
}
