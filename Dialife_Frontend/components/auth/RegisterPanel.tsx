"use client";

import { AuthFeedback } from "./auth-feedback";
import { OtpForm } from "./forms";
import { RegisterInfoForm, RegisterPasswordForm } from "./register-forms";
import { useRegisterFlow } from "./use-register-flow";

export function RegisterPanel() {
  const flow = useRegisterFlow();

  return (
    <>
      <AuthFeedback error={flow.error} notice={flow.notice} />

      <div className="mt-lg">
        {flow.step === "info" ? (
          <RegisterInfoForm
            firstName={flow.firstName}
            onFirstNameChange={flow.setFirstName}
            lastName={flow.lastName}
            onLastNameChange={flow.setLastName}
            gender={flow.gender}
            onGenderChange={flow.setGender}
            nationalCode={flow.nationalCode}
            onNationalCodeChange={flow.setNationalCode}
            mobileNumber={flow.mobileNumber}
            onMobileNumberChange={flow.setMobileNumber}
            onSubmit={flow.register}
            isLoading={flow.isLoading}
          />
        ) : null}

        {flow.step === "otp" ? (
          <OtpForm
            description={`کد تایید به شماره ${flow.registerMobile} ارسال شد. با وارد کردن این کد، شماره همراه شما تایید می‌شود.`}
            code={flow.registerOtp}
            onCodeChange={flow.setRegisterOtp}
            onSubmit={flow.verifyRegistration}
            isLoading={flow.isLoading}
            submitLabel="تایید شماره همراه"
            onBack={() => flow.goTo("info")}
            backLabel="ویرایش اطلاعات"
            onResend={flow.resendRegisterOtp}
          />
        ) : null}

        {flow.step === "password" ? (
          <RegisterPasswordForm
            description="شماره همراه شما با موفقیت تایید شد. اگر بخواهید می‌توانید همین حالا یک رمز عبور برای ورود‌های بعدی تعیین کنید."
            password={flow.password}
            onPasswordChange={flow.setPassword}
            confirmPassword={flow.confirmPassword}
            onConfirmPasswordChange={flow.setConfirmPassword}
            onSubmit={flow.setAccountPassword}
            isLoading={flow.isLoading}
            onSkip={flow.skipPassword}
          />
        ) : null}
      </div>
    </>
  );
}
