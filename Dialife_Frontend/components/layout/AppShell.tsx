import type { ReactNode } from "react";

import AppHeader from "./AppHeader";
import BottomNavigation from "./BottomNavigation";

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div dir="rtl" className="min-h-screen bg-shell">
      <AppHeader />

      <main className="min-h-screen px-4 pt-20 pb-28">
        <div className="mx-auto w-full max-w-md">{children}</div>
      </main>

      <BottomNavigation />
    </div>
  );
}
