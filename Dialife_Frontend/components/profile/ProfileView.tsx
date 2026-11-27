"use client";

import {
  AlertCircle,
  LogOut,
  Mars,
  RefreshCw,
  UserRound,
  Venus,
} from "lucide-react";

import {
  Alert,
  Badge,
  Button,
  Card,
  Heading,
  Skeleton,
  StateCard,
} from "@/components/ui";
import type { PatientProfile } from "@/types/patient";

import { IdentityCard } from "./IdentityCard";
import { PasswordCard } from "./PasswordCard";
import { usePatientProfile } from "./use-patient-profile";

function ProfileHeader({ profile }: { profile: PatientProfile }) {
  const fullName = `${profile.firstName} ${profile.lastName}`.trim();
  const GenderIcon =
    profile.gender === "Female"
      ? Venus
      : profile.gender === "Male"
        ? Mars
        : UserRound;
  const genderLabel =
    profile.gender === "Female" ? "زن" : profile.gender === "Male" ? "مرد" : "";

  return (
    <Card className="overflow-hidden">
      <div className="bg-linear-to-b from-surface-container-low via-surface to-surface px-lg pb-lg pt-xl text-center">
        <span
          role="img"
          aria-label={genderLabel || "کاربر"}
          title={genderLabel || undefined}
          className="mx-auto flex size-24 items-center justify-center rounded-full bg-primary-soft text-primary-strong shadow-level-1 ring-4 ring-surface"
        >
          <GenderIcon aria-hidden className="size-11" />
        </span>

        <Heading as="h1" size="lg" className="mt-md">
          {fullName}
        </Heading>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
          <Badge variant="success" withDot>
            بیمار دیالیز
          </Badge>

          {genderLabel ? <Badge variant="neutral">{genderLabel}</Badge> : null}
        </div>
      </div>
    </Card>
  );
}

function ProfileSkeleton() {
  return (
    <section className="py-6" aria-busy="true">
      <Card className="p-lg text-center">
        <Skeleton className="mx-auto size-24 rounded-full bg-surface-strong" />
        <Skeleton className="mx-auto mt-md h-6 w-40" />
        <Skeleton className="mx-auto mt-2 h-4 w-24" />
      </Card>

      <Card className="mt-md p-lg">
        <Skeleton className="h-5 w-48 bg-surface-strong" />
        <div className="mt-md grid grid-cols-2 gap-3">
          <Skeleton className="h-16" />
          <Skeleton className="h-16" />
          <Skeleton className="h-16" />
          <Skeleton className="h-16" />
        </div>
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
    notice,
    reload,
    clearFeedback,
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
      <ProfileHeader profile={profile} />

      {error ? (
        <Alert variant="error" className="mt-md">
          {error}
        </Alert>
      ) : null}

      {notice ? (
        <Alert variant="success" className="mt-md">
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
        onSave={changePassword}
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
