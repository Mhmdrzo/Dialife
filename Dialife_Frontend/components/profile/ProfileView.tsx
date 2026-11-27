"use client";

import { AlertCircle, LogOut, RefreshCw } from "lucide-react";

import {
  Alert,
  Button,
  Card,
  Skeleton,
  StateCard,
} from "@/components/ui";

import { IdentityCard } from "./IdentityCard";
import { PasswordCard } from "./PasswordCard";
import { usePatientProfile } from "./use-patient-profile";

function ProfileSkeleton() {
  return (
    <section className="py-6" aria-busy="true">
      <Card className="p-lg">
        <div className="flex items-start gap-md">
          <Skeleton className="size-20 shrink-0 rounded-full bg-surface-strong" />

          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-6 w-36 bg-surface-strong" />
            <Skeleton className="h-4 w-44" />
            <Skeleton className="h-6 w-40" />
          </div>

          <Skeleton className="size-11 shrink-0 rounded-full" />
        </div>

        <div className="mt-md grid grid-cols-2 gap-3">
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
        </div>

        <Skeleton className="mt-md h-32" />
      </Card>
    </section>
  );
}

export function ProfileView() {
  const {
    auth,
    profile,
    isReady,
    isLoading,
    error,
    passwordError,
    notice,
    reload,
    clearFeedback,
    clearPasswordError,
    updateProfile,
    changePassword,
    logout,
  } = usePatientProfile();

  if (!isReady || (!auth && !profile)) {
    return <ProfileSkeleton />;
  }

  if (!profile) {
    return (
      <section className="py-6">
        <StateCard
          icon={AlertCircle}
          tone="danger"
          title="دریافت اطلاعات ممکن نشد"
          description={error ?? "اطلاعات پروفایل در دسترس نیست."}
          action={
            <Button variant="outline" onClick={reload}>
              <RefreshCw aria-hidden className="size-4" />
              تلاش دوباره
            </Button>
          }
        />
      </section>
    );
  }

  return (
    <section className="py-6">
      {error ? (
        <Alert variant="error" className="mb-md">
          {error}
        </Alert>
      ) : null}

      {notice ? (
        <Alert variant="success" className="mb-md">
          {notice}
        </Alert>
      ) : null}

      <IdentityCard
        profile={profile}
        isLoading={isLoading}
        onSave={updateProfile}
        onStartEditing={clearFeedback}
        onCancelEditing={clearFeedback}
      />

      <PasswordCard
        hasPassword={profile.hasPassword}
        isLoading={isLoading}
        error={passwordError}
        onSave={changePassword}
        onClearError={clearPasswordError}
      />

      <Button
        type="button"
        variant="outline"
        className="mt-md w-full border-danger-border text-danger-strong hover:border-danger hover:text-danger-strong"
        onClick={logout}
      >
        <LogOut aria-hidden className="size-4" />
        خروج از حساب
      </Button>
    </section>
  );
}
