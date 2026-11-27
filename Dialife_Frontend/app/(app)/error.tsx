"use client";

import { AlertCircle, RefreshCw } from "lucide-react";

import { Button, StateCard } from "@/components/ui";

export default function AppError({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <section className="py-6">
      <StateCard
        icon={AlertCircle}
        tone="danger"
        title="خطایی رخ داد"
        description="نمایش این بخش ممکن نشد. لطفاً دوباره تلاش کنید."
        action={
          <Button variant="outline" onClick={retry}>
            <RefreshCw aria-hidden className="size-4" />
            تلاش دوباره
          </Button>
        }
      />
    </section>
  );
}
