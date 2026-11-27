import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import type { ReactNode } from "react";

import { siteConfig } from "@/config/site";

import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.nameFa} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: ["DiaLife", "بنیاد فرانت‌اند", "طراحی فارسی", "RTL", "مراقبت کلیه"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const { lang, direction } = siteConfig.defaultLocale;

  return (
    <html
      lang={lang}
      dir={direction}
      data-scroll-behavior="smooth"
      className={`${vazirmatn.variable} ${vazirmatn.className}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
