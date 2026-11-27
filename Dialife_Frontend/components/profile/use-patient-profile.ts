"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { ApiError, apiGet, apiPost, getApiErrorMessage } from "@/lib/api";
import {
  clearPatientAuth,
  getPatientAuth,
  savePatientAuth,
} from "@/lib/auth";
import { splitBirthDateInput } from "@/lib/jalali";
import type { PatientAuth, PatientProfile } from "@/types/patient";

export interface ProfileFormValues {
  firstName: string;
  lastName: string;
  birthDate: string;
  bloodGroup: string;
  address: string;
}

export function usePatientProfile() {
  const router = useRouter();

  const [auth, setAuth] = useState<PatientAuth | null>(null);
  const [profile, setProfile] = useState<PatientProfile | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const reload = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const clearPasswordError = useCallback(() => {
    setPasswordError(null);
  }, []);

  const clearFeedback = useCallback(() => {
    setError(null);
    setPasswordError(null);
    setNotice(null);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProfile() {
      const storedAuth = getPatientAuth();

      if (!storedAuth) {
        router.replace("/");
        return;
      }

      setAuth(storedAuth);
      setIsReady(false);
      setError(null);

      try {
        const data = await apiGet<PatientProfile>("/Patients/GetProfile", {
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setProfile(data);
        }
      } catch (requestError) {
        if (controller.signal.aborted) {
          return;
        }

        if (requestError instanceof ApiError && requestError.status === 401) {
          setAuth(null);
          clearPatientAuth();
          router.replace("/");
          return;
        }

        setError(getApiErrorMessage(requestError));
      } finally {
        if (!controller.signal.aborted) {
          setIsReady(true);
        }
      }
    }

    void loadProfile();

    return () => controller.abort();
  }, [router, reloadKey]);

  async function updateProfile(values: ProfileFormValues): Promise<boolean> {
    if (!auth) {
      return false;
    }

    clearFeedback();

    if (!values.firstName.trim() || !values.lastName.trim()) {
      setError("نام و نام خانوادگی الزامی است.");
      return false;
    }

    const birthDateParts = splitBirthDateInput(values.birthDate);
    const hasBirthDate = Boolean(
      birthDateParts.year || birthDateParts.month || birthDateParts.day,
    );

    if (
      hasBirthDate &&
      (!birthDateParts.year || !birthDateParts.month || !birthDateParts.day)
    ) {
      setError("سال، ماه و روز تولد را کامل انتخاب کنید.");
      return false;
    }

    const birthDate = hasBirthDate
      ? `${birthDateParts.year}/${birthDateParts.month}/${birthDateParts.day}`
      : null;

    setIsLoading(true);

    try {
      const updatedProfile = await apiPost<PatientProfile>(
        "/Patients/UpdateProfile",
        {
          firstName: values.firstName.trim(),
          lastName: values.lastName.trim(),
          birthDate,
          bloodGroup: values.bloodGroup || null,
          address: values.address.trim() || null,
        },
      );

      const updatedAuth = {
        ...auth,
        firstName: updatedProfile.firstName,
        lastName: updatedProfile.lastName,
        gender: updatedProfile.gender,
        hasPassword: updatedProfile.hasPassword,
      };

      setProfile(updatedProfile);
      setAuth(updatedAuth);
      savePatientAuth(updatedAuth);
      setNotice("اطلاعات شما با موفقیت ذخیره شد.");
      return true;
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
      return false;
    } finally {
      setIsLoading(false);
    }
  }

  async function changePassword(
    password: string,
    confirmPassword: string,
  ): Promise<boolean> {
    if (!auth || !profile) {
      return false;
    }

    clearFeedback();

    if (!password || !confirmPassword) {
      setPasswordError("برای ثبت رمز عبور، هر دو فیلد را پر کنید.");
      return false;
    }

    if (password !== confirmPassword) {
      setPasswordError("تکرار رمز عبور با رمز عبور مطابقت ندارد.");
      return false;
    }

    setIsLoading(true);

    try {
      await apiPost<unknown>("/Patients/SetPassword", { password });

      const updatedProfile = { ...profile, hasPassword: true };
      const updatedAuth = { ...auth, hasPassword: true };

      setProfile(updatedProfile);
      setAuth(updatedAuth);
      savePatientAuth(updatedAuth);
      setNotice(
        profile.hasPassword
          ? "رمز عبور شما با موفقیت تغییر کرد."
          : "رمز عبور شما با موفقیت ثبت شد.",
      );
      return true;
    } catch (requestError) {
      setPasswordError(getApiErrorMessage(requestError));
      return false;
    } finally {
      setIsLoading(false);
    }
  }

  function logout() {
    clearPatientAuth();
    router.replace("/");
  }

  return {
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
  };
}
