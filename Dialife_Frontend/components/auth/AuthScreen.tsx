"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Activity, CheckCircle2, Plus } from "lucide-react";

import { Alert, Card, Heading, Text } from "@/components/ui";
import { getPatientAuth } from "@/lib/auth";
import { cn } from "@/lib/cn";

import { LoginPanel } from "./LoginPanel";
import { RegisterPanel } from "./RegisterPanel";

type AuthTab = "login" | "register";

const AUTH_TABS: Array<{
  value: AuthTab;
  label: string;
  Icon: typeof CheckCircle2;
}> = [
  { value: "login", label: "قبلاً پرونده دارم", Icon: CheckCircle2 },
  { value: "register", label: "ثبت نام و ایجاد پرونده", Icon: Plus },
];

const tabBase =
  "flex min-h-control items-center justify-center gap-2 rounded-base px-3 text-label-lg transition-colors";

export function AuthScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<AuthTab>("login");

  useEffect(() => {
    if (getPatientAuth()) {
      router.replace("/dashboard");
    }
  }, [router]);

  return (
    <main className="min-h-screen bg-canvas px-4 py-8">
      <div className="mx-auto w-full max-w-md">
        <header className="mb-lg flex flex-col items-center text-center">
          <span className="flex size-14 items-center justify-center rounded-xl bg-primary text-on-primary shadow-level-1">
            <Activity aria-hidden className="size-8" strokeWidth={2.2} />
          </span>

          <Heading as="h1" size="lg" className="mt-md">
            ورود به دیالایف
          </Heading>

          <Text tone="muted" className="mt-1">
            همراه شما در مسیر مراقبت از کلیه‌ها
          </Text>
        </header>

        <Card className="p-lg">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-surface-muted p-1">
            {AUTH_TABS.map(({ value, label, Icon }) => {
              const isActive = tab === value;

              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setTab(value)}
                  aria-pressed={isActive}
                  className={cn(
                    tabBase,
                    isActive
                      ? "bg-surface text-primary-strong shadow-level-1"
                      : "text-text-muted hover:text-primary-strong",
                  )}
                >
                  <Icon aria-hidden className="size-4" />
                  {label}
                </button>
              );
            })}
          </div>

          <Alert variant="info" className="mt-md">
            ورود سریع با کد ملی یا شماره همراه ثبت‌شده در مرکز.
          </Alert>

          {tab === "login" ? <LoginPanel /> : <RegisterPanel />}
        </Card>

        <Text variant="body-sm" tone="subtle" className="mt-lg text-center">
          اطلاعات شما فقط برای ارائه خدمات مراقبتی دیالایف استفاده می‌شود.
        </Text>
      </div>
    </main>
  );
}
