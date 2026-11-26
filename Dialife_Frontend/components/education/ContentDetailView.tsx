"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CalendarDays,
  RefreshCw,
} from "lucide-react";

import {
  Badge,
  Button,
  buttonStyles,
  Card,
  Heading,
  Text,
} from "@/components/ui";
import { apiGet, getApiErrorMessage } from "@/lib/api";
import type { ContentDetail } from "@/types/content";

function formatCreatedAt(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

function DetailSkeleton() {
  return (
    <Card className="animate-pulse p-lg" aria-hidden>
      <div className="h-6 w-3/4 rounded-base bg-surface-strong" />
      <div className="mt-3 h-4 w-1/3 rounded-base bg-surface-muted" />
      <div className="mt-6 space-y-2">
        <div className="h-4 w-full rounded-base bg-surface-muted" />
        <div className="h-4 w-full rounded-base bg-surface-muted" />
        <div className="h-4 w-5/6 rounded-base bg-surface-muted" />
        <div className="h-4 w-2/3 rounded-base bg-surface-muted" />
      </div>
    </Card>
  );
}

export function ContentDetailView({ contentId }: { contentId: string }) {
  const [content, setContent] = useState<ContentDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadContent() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await apiGet<ContentDetail>(
          `/Contents/GetContent/${encodeURIComponent(contentId)}`,
          { signal: controller.signal },
        );

        setContent(data);
      } catch (requestError) {
        if (controller.signal.aborted) {
          return;
        }

        setError(getApiErrorMessage(requestError));
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadContent();

    return () => controller.abort();
  }, [contentId, reloadKey]);

  return (
    <section className="py-6">
      <Link
        href="/education"
        className={buttonStyles({
          variant: "ghost",
          size: "sm",
          className: "-ms-3 mb-md",
        })}
      >
        <ArrowRight aria-hidden className="size-4" />
        بازگشت به آموزش
      </Link>

      {isLoading ? <DetailSkeleton /> : null}

      {!isLoading && error ? (
        <Card className="p-lg text-center">
          <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-danger-soft text-danger-strong">
            <AlertCircle aria-hidden className="size-5" />
          </span>

          <Text tone="muted" className="mt-md">
            {error}
          </Text>

          <Button
            variant="outline"
            className="mt-md"
            onClick={() => setReloadKey((key) => key + 1)}
          >
            <RefreshCw aria-hidden className="size-4" />
            تلاش دوباره
          </Button>
        </Card>
      ) : null}

      {!isLoading && !error && content ? (
        <article>
          <Card className="p-lg">
            <div className="flex items-center gap-sm">
              <span className="flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary-strong">
                <BookOpen aria-hidden className="size-5" />
              </span>

              <Text tone="muted" variant="label-lg">
                مطلب آموزشی
              </Text>
            </div>

            <Heading as="h1" size="lg" className="mt-md">
              {content.title}
            </Heading>

            {formatCreatedAt(content.createdAt) ? (
              <div className="mt-3 flex items-center gap-1.5 text-text-subtle">
                <CalendarDays aria-hidden className="size-4" />
                <Text as="span" variant="body-sm" tone="subtle">
                  {formatCreatedAt(content.createdAt)}
                </Text>
              </div>
            ) : null}

            {content.tags.length > 0 ? (
              <div className="mt-md flex flex-wrap gap-2">
                {content.tags.map((tag) => (
                  <Badge key={tag.id} variant="primary">
                    {tag.name}
                  </Badge>
                ))}
              </div>
            ) : null}

            <div className="my-lg border-t border-separator" />

            <div className="whitespace-pre-line text-body-lg text-text">
              {content.text}
            </div>
          </Card>
        </article>
      ) : null}
    </section>
  );
}
