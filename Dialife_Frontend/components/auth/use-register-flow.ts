"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";

import { useAsyncAction } from "@/hooks/use-async-action";
import { apiPost } from "@/lib/api";
import { savePatientAuth } from "@/lib/auth";
import type {
  PatientAuth,
  PatientGender,
  RequestOtpResult,
} from "@/types/patient";

export type RegisterStep = "info" | "otp" | "password";

export function useRegisterFlow() {
  const router = useRouter();
  const { isLoading, error, notice, setError, setNotice, clearFeedback, run } =
    useAsyncAction();

  const [step, setStep] = useState<RegisterStep>("info");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState<PatientGender | "">("");
  const [nationalCode, setNationalCode] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [registerMobile, setRegisterMobile] = useState("");
  const [registerOtp, setRegisterOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [registeredAuth, setRegisteredAuth] = useState<PatientAuth | null>(
    null,
  );

  function goTo(nextStep: RegisterStep) {
    setStep(nextStep);
    clearFeedback();
  }

  async function register(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!gender) {
      setError("جنسیت را انتخاب کنید.");
      return;
    }

    const selectedGender = gender;

    await run(async () => {
      const result = await apiPost<RequestOtpResult>("/Patients/Register", {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        nationalCode: nationalCode.trim(),
        mobileNumber: mobileNumber.trim(),
        gender: selectedGender,
      });

      setRegisterMobile(result.mobileNumber);
      setRegisterOtp("");
      setStep("otp");
    });
  }

  async function resendRegisterOtp() {
    await run(async () => {
      const result = await apiPost<RequestOtpResult>("/Patients/Register", {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        nationalCode: nationalCode.trim(),
        mobileNumber: mobileNumber.trim(),
        gender,
      });

      setRegisterMobile(result.mobileNumber);
      setNotice("کد تایید دوباره ارسال شد.");
    });
  }

  async function verifyRegistration(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await run(async () => {
      const auth = await apiPost<PatientAuth>("/Patients/VerifyRegistration", {
        mobileNumber: registerMobile,
        code: registerOtp.trim(),
      });

      savePatientAuth(auth);
      setRegisteredAuth(auth);
      setStep("password");
    });
  }

  async function setAccountPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!registeredAuth) {
      setError("برای تعیین رمز عبور، ابتدا شماره همراه خود را تایید کنید.");
      return;
    }

    if (!password || !confirmPassword) {
      setError("برای تعیین رمز عبور، هر دو فیلد را پر کنید.");
      return;
    }

    if (password !== confirmPassword) {
      setError("تکرار رمز عبور با رمز عبور مطابقت ندارد.");
      return;
    }

    await run(async () => {
      await apiPost<unknown>(
        "/Patients/SetPassword",
        { password },
        { headers: { Authorization: `Bearer ${registeredAuth.token}` } },
      );

      savePatientAuth({ ...registeredAuth, hasPassword: true });
      router.replace("/dashboard");
    });
  }

  function skipPassword() {
    router.replace("/dashboard");
  }

  return {
    step,
    isLoading,
    error,
    notice,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    gender,
    setGender,
    nationalCode,
    setNationalCode,
    mobileNumber,
    setMobileNumber,
    registerMobile,
    registerOtp,
    setRegisterOtp,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    goTo,
    register,
    resendRegisterOtp,
    verifyRegistration,
    setAccountPassword,
    skipPassword,
  };
}

export type RegisterFlow = ReturnType<typeof useRegisterFlow>;
