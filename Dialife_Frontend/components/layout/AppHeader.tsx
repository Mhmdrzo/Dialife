import { Activity, Phone } from "lucide-react";

export default function AppHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-shell-border/40 bg-shell/90 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-md items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-shell-accent text-on-primary">
            <Activity size={23} strokeWidth={2.2} />
          </div>

          <div className="flex flex-col">
            <h1 className="text-base font-bold text-shell-text">دیالایف</h1>
            <p className="text-label-sm text-shell-muted">
              راهنمای ویژه سلامت شما
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-label="امداد فوری"
          className="flex size-10 items-center justify-center rounded-lg bg-emergency-soft text-emergency transition-colors hover:bg-emergency-hover"
        >
          <Phone size={21} strokeWidth={2.2} />
        </button>
      </div>
    </header>
  );
}
