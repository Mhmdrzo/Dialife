import type { ReactNode } from "react";

export type Direction = "rtl" | "ltr";

export type Locale = "fa" | "en";

export interface LocaleConfig {
  /** BCP 47 locale used for `Intl` formatting. */
  locale: string;
  /** Value for the `lang` attribute. */
  lang: string;
  direction: Direction;
  label: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  nameFa: string;
  tagline: string;
  description: string;
  defaultLocale: LocaleConfig;
}

export type WithChildren<T = unknown> = T & {
  children: ReactNode;
};
