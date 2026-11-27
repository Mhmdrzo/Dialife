"use client";

import {
  Activity,
  BookOpen,
  CircleUserRound,
  Droplet,
  House,
  PillBottle,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/cn";

const navigationItems = [
  { label: "خانه", href: "/dashboard", icon: House },
  { label: "پایش", href: "/monitor", icon: Droplet },
  { label: "تغذیه و دارو", href: "/medications-nutrition", icon: PillBottle },
  { label: "دیالیز", href: "/dialysis-sessions", icon: Activity },
  { label: "آموزش", href: "/education", icon: BookOpen },
  { label: "پروفایل", href: "/profile", icon: CircleUserRound },
];

export default function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="ناوبری اصلی"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-shell-border/50 bg-shell/95 pb-[env(safe-area-inset-bottom)] shadow-nav backdrop-blur-md"
    >
      <div className="mx-auto grid h-[68px] max-w-md grid-cols-6 items-center px-1">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-full flex-col items-center justify-center gap-1 transition-colors",
                active
                  ? "text-shell-accent"
                  : "text-shell-muted hover:text-shell-accent",
              )}
            >
              <Icon size={21} strokeWidth={active ? 2.5 : 1.8} />

              <span
                className={cn(
                  "whitespace-nowrap text-[9px]",
                  active ? "font-bold" : "font-medium",
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
