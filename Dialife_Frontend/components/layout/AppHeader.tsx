import { Activity, Phone } from "lucide-react";

export default function AppHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#bdc9c6]/40 bg-[#faf8ff]/90 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-md items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#005c55] text-white">
            <Activity size={23} strokeWidth={2.2} />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-[#131b2e]">دیالایف</h1>
            </div>

            <p className="text-[11px] text-[#6e7977]">راهنمای ویژه سلامت شما</p>
          </div>
        </div>

        <button
          type="button"
          aria-label="امداد فوری"
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#fee2e2] text-[#b42318] transition-colors hover:bg-[#fecaca]"
        >
          <Phone size={21} strokeWidth={2.2} />
        </button>
      </div>
    </header>
  );
}
