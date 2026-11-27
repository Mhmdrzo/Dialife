"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Info,
  KeyRound,
  Mars,
  Plus,
  Smartphone,
  Venus,
} from "lucide-react";

import { Button, Card, Heading, Input, Text } from "@/components/ui";
import { apiPost, getApiErrorMessage } from "@/lib/api";
import { getPatientAuth, savePatientAuth } from "@/lib/auth";
import { cn } from "@/lib/cn";
import type {
  PatientAuth,
  PatientGender,
  RequestOtpResult,
} from "@/types/patient";

type AuthTab = "login" | "register";
type LoginStep =
  | "quick"
  | "otp"
  | "password"
  | "forgot"
  | "forgotOtp"
  | "forgotPassword";
type RegisterStep = "info" | "otp" | "password";

export function AuthScreen() {
  const router = useRouter();

  const [tab, setTab] = useState<AuthTab>("login");
  const [loginStep, setLoginStep] = useState<LoginStep>("quick");
  const [registerStep, setRegisterStep] = useState<RegisterStep>("info");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginOtp, setLoginOtp] = useState("");
  const [loginMobile, setLoginMobile] = useState("");
  const [forgotIdentifier, setForgotIdentifier] = useState("");
  const [forgotMobile, setForgotMobile] = useState("");
  const [forgotOtp, setForgotOtp] = useState("");
  const [forgotAuth, setForgotAuth] = useState<PatientAuth | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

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

  useEffect(() => {
    if (getPatientAuth()) {
      router.replace("/dashboard");
    }
  }, [router]);

  function clearFeedback() {
    setError(null);
    setNotice(null);
  }

  function switchTab(nextTab: AuthTab) {
    setTab(nextTab);
    setLoginStep("quick");
    setRegisterStep("info");
    setLoginOtp("");
    setForgotOtp("");
    setRegisterOtp("");
    clearFeedback();
  }

  async function run(action: () => Promise<void>) {
    setIsLoading(true);
    clearFeedback();

    try {
      await action();
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setIsLoading(false);
    }
  }

  async function handleLoginQuick(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await run(async () => {
      const result = await apiPost<RequestOtpResult>(
        "/Patients/RequestLoginOtp",
        { identifier: loginIdentifier.trim() },
      );

      setLoginMobile(result.mobileNumber);
      setLoginOtp("");
      setLoginStep("otp");
    });
  }

  async function handleResendLoginOtp() {
    await run(async () => {
      const result = await apiPost<RequestOtpResult>(
        "/Patients/RequestLoginOtp",
        { identifier: loginIdentifier.trim() },
      );

      setLoginMobile(result.mobileNumber);
      setNotice("کد تایید دوباره ارسال شد.");
    });
  }

  async function handleLoginOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await run(async () => {
      const auth = await apiPost<PatientAuth>("/Patients/VerifyLoginOtp", {
        identifier: loginIdentifier.trim(),
        code: loginOtp.trim(),
      });

      savePatientAuth(auth);
      router.replace("/dashboard");
    });
  }

  async function handlePasswordLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await run(async () => {
      const auth = await apiPost<PatientAuth>("/Patients/Login", {
        identifier: loginIdentifier.trim(),
        password: loginPassword,
      });

      savePatientAuth(auth);
      router.replace("/dashboard");
    });
  }

  async function handleForgotPasswordRequest(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    await run(async () => {
      const result = await apiPost<RequestOtpResult>(
        "/Patients/RequestLoginOtp",
        { identifier: forgotIdentifier.trim() },
      );

      setForgotMobile(result.mobileNumber);
      setForgotOtp("");
      setLoginStep("forgotOtp");
    });
  }

  async function handleResendForgotOtp() {
    await run(async () => {
      const result = await apiPost<RequestOtpResult>(
        "/Patients/RequestLoginOtp",
        { identifier: forgotIdentifier.trim() },
      );

      setForgotMobile(result.mobileNumber);
      setNotice("کد تایید دوباره ارسال شد.");
    });
  }

  async function handleForgotOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await run(async () => {
      const auth = await apiPost<PatientAuth>("/Patients/VerifyLoginOtp", {
        identifier: forgotIdentifier.trim(),
        code: forgotOtp.trim(),
      });

      setForgotAuth(auth);
      setLoginStep("forgotPassword");
    });
  }

  async function handleResetPassword(event: FormEvent<HTMLFormElement>) {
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
        {
          headers: {
            Authorization: `Bearer ${forgotAuth.token}`,
          },
        },
      );

      savePatientAuth({ ...forgotAuth, hasPassword: true });
      router.replace("/dashboard");
    });
  }

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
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
      setRegisterStep("otp");
    });
  }

  async function handleResendRegisterOtp() {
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

  async function handleVerifyRegistration(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await run(async () => {
      const auth = await apiPost<PatientAuth>("/Patients/VerifyRegistration", {
        mobileNumber: registerMobile,
        code: registerOtp.trim(),
      });

      savePatientAuth(auth);
      setRegisteredAuth(auth);
      setRegisterStep("password");
    });
  }

  async function handleSetPassword(event: FormEvent<HTMLFormElement>) {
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
        {
          headers: {
            Authorization: `Bearer ${registeredAuth.token}`,
          },
        },
      );

      savePatientAuth({ ...registeredAuth, hasPassword: true });
      router.replace("/dashboard");
    });
  }

  function skipPassword() {
    router.replace("/dashboard");
  }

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
            <button
              type="button"
              onClick={() => switchTab("login")}
              aria-pressed={tab === "login"}
              className={cn(
                "flex min-h-control items-center justify-center gap-2 rounded-base px-3 text-label-lg transition-colors",
                tab === "login"
                  ? "bg-surface text-primary-strong shadow-level-1"
                  : "text-text-muted hover:text-primary-strong",
              )}
            >
              <CheckCircle2 aria-hidden className="size-4" />
              قبلاً پرونده دارم
            </button>

            <button
              type="button"
              onClick={() => switchTab("register")}
              aria-pressed={tab === "register"}
              className={cn(
                "flex min-h-control items-center justify-center gap-2 rounded-base px-3 text-label-lg transition-colors",
                tab === "register"
                  ? "bg-surface text-primary-strong shadow-level-1"
                  : "text-text-muted hover:text-primary-strong",
              )}
            >
              <Plus aria-hidden className="size-4" />
              ثبت نام و ایجاد پرونده
            </button>
          </div>

          <div className="mt-md flex items-start gap-2 rounded-base bg-secondary-soft px-3 py-2.5 text-secondary">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
            <Text as="span" variant="body-sm" className="text-secondary">
              ورود سریع با کد ملی یا شماره همراه ثبت‌شده در مرکز.
            </Text>
          </div>

          {error ? (
            <div
              role="alert"
              className="mt-md flex items-start gap-2 rounded-base border border-danger-border bg-danger-soft px-3 py-2.5 text-danger-strong"
            >
              <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
              <Text as="span" variant="body-sm" tone="danger">
                {error}
              </Text>
            </div>
          ) : null}

          {notice ? (
            <div className="mt-md flex items-start gap-2 rounded-base border border-success-border bg-success-soft px-3 py-2.5 text-success-strong">
              <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0" />
              <Text as="span" variant="body-sm" tone="success">
                {notice}
              </Text>
            </div>
          ) : null}

          <div className="mt-lg">
            {tab === "login" ? (
              <>
                {loginStep === "quick" ? (
                  <form onSubmit={handleLoginQuick} className="space-y-4">
                    <Input
                      label="کد ملی یا شماره همراه"
                      value={loginIdentifier}
                      onChange={(event) =>
                        setLoginIdentifier(event.target.value)
                      }
                      placeholder="مثلاً ۰۰۱۲۳۴۵۶۷۸"
                      inputMode="numeric"
                      autoComplete="username"
                      leadingIcon={<Smartphone className="size-4" />}
                      required
                    />

                    <Button
                      type="submit"
                      className="w-full"
                      isLoading={isLoading}
                    >
                      دریافت کد تایید
                    </Button>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setLoginStep("password");
                          clearFeedback();
                        }}
                        className="text-label-lg text-primary-strong hover:underline"
                      >
                        ورود با رمز عبور
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setLoginStep("forgot");
                          clearFeedback();
                        }}
                        className="text-label-lg text-text-muted hover:text-primary-strong hover:underline"
                      >
                        رمز عبور را فراموش کرده‌ام
                      </button>
                    </div>
                  </form>
                ) : null}

                {loginStep === "otp" ? (
                  <form onSubmit={handleLoginOtp} className="space-y-4">
                    <Text tone="muted" variant="body-sm">
                      کد تایید به شماره {loginMobile} ارسال شد.
                    </Text>

                    <Input
                      label="کد تایید"
                      value={loginOtp}
                      onChange={(event) => setLoginOtp(event.target.value)}
                      placeholder="کد ۴ تا ۶ رقمی"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      leadingIcon={<KeyRound className="size-4" />}
                      required
                    />

                    <Button
                      type="submit"
                      className="w-full"
                      isLoading={isLoading}
                    >
                      تایید و ورود
                    </Button>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setLoginStep("quick");
                          clearFeedback();
                        }}
                        className="text-label-lg text-text-muted hover:text-primary-strong hover:underline"
                      >
                        ویرایش شماره
                      </button>

                      <button
                        type="button"
                        onClick={handleResendLoginOtp}
                        disabled={isLoading}
                        className="text-label-lg text-primary-strong hover:underline disabled:opacity-50"
                      >
                        ارسال مجدد کد
                      </button>
                    </div>
                  </form>
                ) : null}

                {loginStep === "password" ? (
                  <form onSubmit={handlePasswordLogin} className="space-y-4">
                    <Input
                      label="کد ملی یا شماره همراه"
                      value={loginIdentifier}
                      onChange={(event) =>
                        setLoginIdentifier(event.target.value)
                      }
                      placeholder="مثلاً ۰۰۱۲۳۴۵۶۷۸"
                      inputMode="numeric"
                      autoComplete="username"
                      leadingIcon={<Smartphone className="size-4" />}
                      required
                    />

                    <Input
                      label="رمز عبور"
                      type="password"
                      value={loginPassword}
                      onChange={(event) => setLoginPassword(event.target.value)}
                      autoComplete="current-password"
                      leadingIcon={<KeyRound className="size-4" />}
                      required
                    />

                    <Button
                      type="submit"
                      className="w-full"
                      isLoading={isLoading}
                    >
                      ورود
                    </Button>

                    <button
                      type="button"
                      onClick={() => {
                        setLoginStep("quick");
                        clearFeedback();
                      }}
                      className="text-label-lg text-text-muted hover:text-primary-strong hover:underline"
                    >
                      ورود با کد یک‌بار مصرف
                    </button>
                  </form>
                ) : null}

                {loginStep === "forgot" ? (
                  <form
                    onSubmit={handleForgotPasswordRequest}
                    className="space-y-4"
                  >
                    <Text tone="muted" variant="body-sm">
                      کد ملی یا شماره همراه خود را وارد کنید تا کد تایید برای
                      بازیابی رمز عبور پیامک شود.
                    </Text>

                    <Input
                      label="کد ملی یا شماره همراه"
                      value={forgotIdentifier}
                      onChange={(event) =>
                        setForgotIdentifier(event.target.value)
                      }
                      placeholder="مثلاً ۰۰۱۲۳۴۵۶۷۸"
                      inputMode="numeric"
                      autoComplete="username"
                      leadingIcon={<Smartphone className="size-4" />}
                      required
                    />

                    <Button
                      type="submit"
                      className="w-full"
                      isLoading={isLoading}
                    >
                      دریافت کد بازیابی
                    </Button>

                    <button
                      type="button"
                      onClick={() => {
                        setLoginStep("quick");
                        clearFeedback();
                      }}
                      className="text-label-lg text-text-muted hover:text-primary-strong hover:underline"
                    >
                      بازگشت به ورود
                    </button>
                  </form>
                ) : null}

                {loginStep === "forgotOtp" ? (
                  <form onSubmit={handleForgotOtp} className="space-y-4">
                    <Text tone="muted" variant="body-sm">
                      کد بازیابی به شماره {forgotMobile} ارسال شد.
                    </Text>

                    <Input
                      label="کد تایید"
                      value={forgotOtp}
                      onChange={(event) => setForgotOtp(event.target.value)}
                      placeholder="کد ۴ تا ۶ رقمی"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      leadingIcon={<KeyRound className="size-4" />}
                      required
                    />

                    <Button
                      type="submit"
                      className="w-full"
                      isLoading={isLoading}
                    >
                      تایید کد بازیابی
                    </Button>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setLoginStep("forgot");
                          clearFeedback();
                        }}
                        className="text-label-lg text-text-muted hover:text-primary-strong hover:underline"
                      >
                        ویرایش شماره
                      </button>

                      <button
                        type="button"
                        onClick={handleResendForgotOtp}
                        disabled={isLoading}
                        className="text-label-lg text-primary-strong hover:underline disabled:opacity-50"
                      >
                        ارسال مجدد کد
                      </button>
                    </div>
                  </form>
                ) : null}

                {loginStep === "forgotPassword" ? (
                  <form onSubmit={handleResetPassword} className="space-y-4">
                    <Text tone="muted" variant="body-sm">
                      هویت شما تایید شد. رمز عبور جدید خود را وارد کنید.
                    </Text>

                    <Input
                      label="رمز عبور جدید"
                      type="password"
                      value={newPassword}
                      onChange={(event) => setNewPassword(event.target.value)}
                      autoComplete="new-password"
                      leadingIcon={<KeyRound className="size-4" />}
                      required
                    />

                    <Input
                      label="تکرار رمز عبور جدید"
                      type="password"
                      value={confirmNewPassword}
                      onChange={(event) =>
                        setConfirmNewPassword(event.target.value)
                      }
                      autoComplete="new-password"
                      leadingIcon={<KeyRound className="size-4" />}
                      required
                    />

                    <Button
                      type="submit"
                      className="w-full"
                      isLoading={isLoading}
                    >
                      ثبت رمز عبور و ورود
                    </Button>

                    <button
                      type="button"
                      onClick={() => {
                        setLoginStep("quick");
                        clearFeedback();
                      }}
                      className="text-label-lg text-text-muted hover:text-primary-strong hover:underline"
                    >
                      بازگشت به ورود
                    </button>
                  </form>
                ) : null}
              </>
            ) : null}

            {tab === "register" ? (
              <>
                {registerStep === "info" ? (
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <Input
                        label="نام"
                        value={firstName}
                        onChange={(event) => setFirstName(event.target.value)}
                        autoComplete="given-name"
                        required
                      />

                      <Input
                        label="نام خانوادگی"
                        value={lastName}
                        onChange={(event) => setLastName(event.target.value)}
                        autoComplete="family-name"
                        required
                      />
                    </div>

                    <fieldset>
                      <legend className="mb-2 block text-label-lg text-text">
                        جنسیت
                      </legend>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setGender("Female")}
                          aria-pressed={gender === "Female"}
                          className={cn(
                            "flex min-h-control items-center justify-center gap-2 rounded-base border px-3 text-label-lg transition-colors",
                            gender === "Female"
                              ? "border-primary bg-primary-subtle text-primary-strong"
                              : "border-border-strong bg-surface text-text-muted hover:border-primary/40",
                          )}
                        >
                          <Venus aria-hidden className="size-4" />
                          زن
                        </button>

                        <button
                          type="button"
                          onClick={() => setGender("Male")}
                          aria-pressed={gender === "Male"}
                          className={cn(
                            "flex min-h-control items-center justify-center gap-2 rounded-base border px-3 text-label-lg transition-colors",
                            gender === "Male"
                              ? "border-primary bg-primary-subtle text-primary-strong"
                              : "border-border-strong bg-surface text-text-muted hover:border-primary/40",
                          )}
                        >
                          <Mars aria-hidden className="size-4" />
                          مرد
                        </button>
                      </div>
                    </fieldset>

                    <Input
                      label="کد ملی"
                      value={nationalCode}
                      onChange={(event) => setNationalCode(event.target.value)}
                      placeholder="کد ملی ۱۰ رقمی"
                      inputMode="numeric"
                      autoComplete="off"
                      maxLength={10}
                      leadingIcon={<Smartphone className="size-4" />}
                      required
                    />

                    <Input
                      label="شماره همراه"
                      value={mobileNumber}
                      onChange={(event) => setMobileNumber(event.target.value)}
                      placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                      inputMode="tel"
                      autoComplete="tel"
                      leadingIcon={<Smartphone className="size-4" />}
                      required
                    />

                    <Button
                      type="submit"
                      className="w-full"
                      isLoading={isLoading}
                    >
                      دریافت کد تایید
                    </Button>
                  </form>
                ) : null}

                {registerStep === "otp" ? (
                  <form
                    onSubmit={handleVerifyRegistration}
                    className="space-y-4"
                  >
                    <Text tone="muted" variant="body-sm">
                      کد تایید به شماره {registerMobile} ارسال شد. با وارد کردن
                      این کد، شماره همراه شما تایید می‌شود.
                    </Text>

                    <Input
                      label="کد تایید"
                      value={registerOtp}
                      onChange={(event) => setRegisterOtp(event.target.value)}
                      placeholder="کد ۴ تا ۶ رقمی"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      leadingIcon={<KeyRound className="size-4" />}
                      required
                    />

                    <Button
                      type="submit"
                      className="w-full"
                      isLoading={isLoading}
                    >
                      تایید شماره همراه
                    </Button>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setRegisterStep("info");
                          clearFeedback();
                        }}
                        className="text-label-lg text-text-muted hover:text-primary-strong hover:underline"
                      >
                        ویرایش اطلاعات
                      </button>

                      <button
                        type="button"
                        onClick={handleResendRegisterOtp}
                        disabled={isLoading}
                        className="text-label-lg text-primary-strong hover:underline disabled:opacity-50"
                      >
                        ارسال مجدد کد
                      </button>
                    </div>
                  </form>
                ) : null}

                {registerStep === "password" ? (
                  <form onSubmit={handleSetPassword} className="space-y-4">
                    <Text tone="muted" variant="body-sm">
                      شماره همراه شما با موفقیت تایید شد. اگر بخواهید می‌توانید
                      همین حالا یک رمز عبور برای ورود‌های بعدی تعیین کنید.
                    </Text>

                    <Input
                      label="رمز عبور"
                      type="password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      autoComplete="new-password"
                      leadingIcon={<KeyRound className="size-4" />}
                    />

                    <Input
                      label="تکرار رمز عبور"
                      type="password"
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      }
                      autoComplete="new-password"
                      leadingIcon={<KeyRound className="size-4" />}
                    />

                    <Button
                      type="submit"
                      className="w-full"
                      isLoading={isLoading}
                    >
                      ثبت رمز و ورود
                    </Button>

                    <Button
                      type="button"
                      variant="ghost"
                      className="w-full"
                      onClick={skipPassword}
                    >
                      فعلاً رد کن و وارد شو
                    </Button>
                  </form>
                ) : null}
              </>
            ) : null}
          </div>
        </Card>

        <Text variant="body-sm" tone="subtle" className="mt-lg text-center">
          اطلاعات شما فقط برای ارائه خدمات مراقبتی دیالایف استفاده می‌شود.
        </Text>
      </div>
    </main>
  );
}
