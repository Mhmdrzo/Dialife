import type { Metadata } from "next";

import { AuthScreen } from "@/components/auth/AuthScreen";

export const metadata: Metadata = {
  title: "ورود و ثبت‌نام",
};

export default function HomePage() {
  return <AuthScreen />;
}
