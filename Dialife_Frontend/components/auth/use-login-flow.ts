"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";

import { useAsyncAction } from "@/hooks/use-async-action";
import { apiPost } from "@/lib/api";
import { savePatientAuth } from "@/lib/auth";
import type { PatientAuth, RequestOtpResult } from "@/types/patient";

export type LoginStep =
  | "quick"
  | "otp"
  | "password"
  | "forgot"
  | "forgotOtp"
  | "forgotPassword";

export function useLoginFlow() {
  const router = useRouter();
  const { isLoading, error, notice, setError, setNotice, clearFeedback, run } =
    useAsyncAction();

  const [step, setStep] = useState<LoginStep>("password");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [mobile, setMobile] = useState("");
  const [forgotIdentifier, setForgotIdentifier] = useState("");
  const [forgotMobile, setForgotMobile] = useState("");
  const [forgotOtp, setForgotOtp] = useState("");
  const [forgotAuth, setForgotAuth] = useState<PatientAuth | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  function goTo(nextStep: LoginStep) {
    setStep(nextStep);
    clearFeedback();
  }

  function completeLogin(auth: PatientAuth) {
    savePatientAuth(auth);
    router.replace("/dashboard");
  }

  async function requestLoginOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await run(async () => {
      const result = await apiPost<RequestOtpResult>(
        "/Patients/RequestLoginOtp",
        { identifier: identifier.trim() },
      );

      setMobile(result.mobileNumber);
      setOtp("");
      setStep("otp");
    });
  }

  async function resendLoginOtp() {
    await run(async () => {
      const result = await apiPost<RequestOtpResult>(
        "/Patients/RequestLoginOtp",
        { identifier: identifier.trim() },
      );

      setMobile(result.mobileNumber);
      setNotice("کد تایید دوباره ارسال شد.");
    });
  }

  async function verifyLoginOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await run(async () => {
      const auth = await apiPost<PatientAuth>("/Patients/VerifyLoginOtp", {
        identifier: identifier.trim(),
        code: otp.trim(),
      });

      completeLogin(auth);
    });
  }

  async function loginWithPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await run(async () => {
      const auth = await apiPost<PatientAuth>("/Patients/Login", {
        identifier: identifier.trim(),
        password,
      });

      completeLogin(auth);
    });
  }

  async function requestPasswordReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await run(async () => {
      const result = await apiPost<RequestOtpResult>(
        "/Patients/RequestLoginOtp",
        { identifier: forgotIdentifier.trim() },
      );

      setForgotMobile(result.mobileNumber);
      setForgotOtp("");
      setStep("forgotOtp");
    });
  }

  async function resendForgotOtp() {
    await run(async () => {
      const result = await apiPost<RequestOtpResult>(
        "/Patients/RequestLoginOtp",
        { identifier: forgotIdentifier.trim() },
      );

      setForgotMobile(result.mobileNumber);
      setNotice("کد تایید دوباره ارسال شد.");
    });
  }

  async function verifyForgotOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await run(async () => {
      const auth = await apiPost<PatientAuth>("/Patients/VerifyLoginOtp", {
        identifier: forgotIdentifier.trim(),
        code: forgotOtp.trim(),
      });

      setForgotAuth(auth);
      setStep("forgotPassword");
    });
  }

  async function resetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!forgotAuth) {
      setError("برای تغییر رمز عبور، ابتدا کد تایید را وارد کنید.");
      return;
    }

    if (!newPassword || !confirmNewPassword) {
      setError("برای تعیین رمز عبور جدید، هر دو فیلد را پر کنید.");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setError("تکرار رمز عبور جدید با رمز عبور مطابقت ندارد.");
      return;
    }

    await run(async () => {
      await apiPost<unknown>(
        "/Patients/SetPassword",
        { password: newPassword },
        { headers: { Authorization: `Bearer ${forgotAuth.token}` } },
      );

      completeLogin({ ...forgotAuth, hasPassword: true });
    });
  }

  return {
    step,
    isLoading,
    error,
    notice,
    identifier,
    setIdentifier,
    password,
    setPassword,
    otp,
    setOtp,
    mobile,
    forgotIdentifier,
    setForgotIdentifier,
    forgotMobile,
    forgotOtp,
    setForgotOtp,
    newPassword,
    setNewPassword,
    confirmNewPassword,
    setConfirmNewPassword,
    goTo,
    requestLoginOtp,
    resendLoginOtp,
    verifyLoginOtp,
    loginWithPassword,
    requestPasswordReset,
    resendForgotOtp,
    verifyForgotOtp,
    resetPassword,
  };
}

export type LoginFlow = ReturnType<typeof useLoginFlow>;
