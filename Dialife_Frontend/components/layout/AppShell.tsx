import type { ReactNode } from "react";
import AppHeader from "./AppHeader";
import BottomNavigation from "./BottomNavigation";
import PageContainer from "./PageContainer";

export default function AppShell({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div dir="rtl" className="min-h-screen bg-[#faf8ff]">
      <AppHeader />

      <main className="min-h-screen pt-20 pb-28">
        <PageContainer>{children}</PageContainer>
      </main>

      <BottomNavigation />
    </div>
  );
}
