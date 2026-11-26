import { Activity } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";

import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="relative sticky top-0 z-40 border-b border-separator bg-surface/90 backdrop-blur-md">
      <Container className="flex min-h-header items-center justify-between gap-md">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-base focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring"
          aria-label={`${siteConfig.nameFa} — صفحه اصلی`}
        >
          <span className="grid size-10 place-items-center rounded-lg bg-primary text-on-primary shadow-level-1">
            <Activity aria-hidden className="size-5" />
          </span>
          <span className="flex flex-col">
            <span className="text-headline-md leading-none text-text">
              {siteConfig.nameFa}
            </span>
            <span className="mt-1 text-label-sm text-text-muted">
              {siteConfig.tagline}
            </span>
          </span>
        </Link>

        <nav aria-label="ناوبری اصلی" className="hidden items-center gap-1 sm:flex">
          {mainNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-base px-3 py-2 text-label-lg text-text-muted transition-colors hover:bg-primary-subtle hover:text-primary-strong"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <MobileNav items={mainNavigation} />
      </Container>
    </header>
  );
}
