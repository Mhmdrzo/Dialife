"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  House,
  Droplet,
  PillBottle,
  Activity,
  BookOpen,
  CircleUserRound,
} from "lucide-react";

const navigationItems = [
  {
    label: "خانه",
    href: "/dashboard",
    icon: House,
  },
  {
    label: "پایش",
    href: "/monitor",
    icon: Droplet,
  },
  {
    label: "تغذیه و دارو",
    href: "/medications-nutrition",
    icon: PillBottle,
  },
  {
    label: "دیالیز",
    href: "/dialysis-sessions",
    icon: Activity,
  },
  {
    label: "آموزش",
    href: "/education",
    icon: BookOpen,
  },
  {
    label: "پروفایل",
    href: "/profile",
    icon: CircleUserRound,
  },
];

export default function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-[#bdc9c6]/50 bg-[#faf8ff]/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(19,27,46,0.05)] backdrop-blur-md">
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
              className={`flex h-full flex-col items-center justify-center gap-1 transition-colors ${
                active
                  ? "text-[#005c55]"
                  : "text-[#6e7977] hover:text-[#005c55]"
              }`}
            >
              <Icon
                size={21}
                strokeWidth={active ? 2.5 : 1.8}
              />

              <span
                className={`whitespace-nowrap text-[9px] ${
                  active ? "font-bold" : "font-medium"
                }`}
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
