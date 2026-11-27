"use client";

import {
  FormLink,
  FormLinks,
  IdentifierForm,
  OtpForm,
  PasswordLoginForm,
  ResetPasswordForm,
} from "./forms";
import { AuthFeedback } from "./auth-feedback";
import { useLoginFlow } from "./use-login-flow";

export function LoginPanel() {
  const flow = useLoginFlow();

  return (
    <>
      <AuthFeedback error={flow.error} notice={flow.notice} />

      <div className="mt-lg">
        {flow.step === "quick" ? (
          <IdentifierForm
            identifier={flow.identifier}
            onIdentifierChange={flow.setIdentifier}
            onSubmit={flow.requestLoginOtp}
            isLoading={flow.isLoading}
            submitLabel="دریافت کد تایید"
            footer={
              <FormLink
                tone="primary"
                onClick={() => flow.goTo("password")}
              >
                ورود با رمز عبور
              </FormLink>
            }
          />
        ) : null}

        {flow.step === "otp" ? (
          <OtpForm
            description={`کد تایید به شماره ${flow.mobile} ارسال شد.`}
            code={flow.otp}
            onCodeChange={flow.setOtp}
            onSubmit={flow.verifyLoginOtp}
            isLoading={flow.isLoading}
            submitLabel="تایید و ورود"
            onBack={() => flow.goTo("quick")}
            backLabel="ویرایش شماره"
            onResend={flow.resendLoginOtp}
          />
        ) : null}

        {flow.step === "password" ? (
          <PasswordLoginForm
            identifier={flow.identifier}
            onIdentifierChange={flow.setIdentifier}
            password={flow.password}
            onPasswordChange={flow.setPassword}
            onSubmit={flow.loginWithPassword}
            isLoading={flow.isLoading}
            footer={
              <FormLinks>
                <FormLink onClick={() => flow.goTo("quick")}>
                  ورود با کد یک‌بار مصرف
                </FormLink>
                <FormLink onClick={() => flow.goTo("forgot")}>
                  رمز عبور را فراموش کرده‌ام
                </FormLink>
              </FormLinks>
            }
          />
        ) : null}

        {flow.step === "forgot" ? (
          <IdentifierForm
            description="کد ملی یا شماره همراه خود را وارد کنید تا کد تایید برای بازیابی رمز عبور پیامک شود."
            identifier={flow.forgotIdentifier}
            onIdentifierChange={flow.setForgotIdentifier}
            onSubmit={flow.requestPasswordReset}
            isLoading={flow.isLoading}
            submitLabel="دریافت کد بازیابی"
            footer={
              <FormLink onClick={() => flow.goTo("password")}>
                بازگشت به ورود
              </FormLink>
            }
          />
        ) : null}

        {flow.step === "forgotOtp" ? (
          <OtpForm
            description={`کد بازیابی به شماره ${flow.forgotMobile} ارسال شد.`}
            code={flow.forgotOtp}
            onCodeChange={flow.setForgotOtp}
            onSubmit={flow.verifyForgotOtp}
            isLoading={flow.isLoading}
            submitLabel="تایید کد بازیابی"
            onBack={() => flow.goTo("forgot")}
            backLabel="ویرایش شماره"
            onResend={flow.resendForgotOtp}
          />
        ) : null}

        {flow.step === "forgotPassword" ? (
          <ResetPasswordForm
            description="هویت شما تایید شد. رمز عبور جدید خود را وارد کنید."
            password={flow.newPassword}
            onPasswordChange={flow.setNewPassword}
            confirmPassword={flow.confirmNewPassword}
            onConfirmPasswordChange={flow.setConfirmNewPassword}
            onSubmit={flow.resetPassword}
            isLoading={flow.isLoading}
            onBack={() => flow.goTo("password")}
          />
        ) : null}
      </div>
    </>
  );
}
