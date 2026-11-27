"use client";

import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CalendarDays,
  RefreshCw,
} from "lucide-react";

import {
  Button,
  buttonStyles,
  Card,
  Heading,
  Skeleton,
  StateCard,
  Text,
} from "@/components/ui";
import { useApiQuery } from "@/hooks/use-api-query";
import { formatDate } from "@/lib/format";
import type { ContentDetail } from "@/types/content";

import { ContentTags } from "./ContentTags";

function ContentDetailSkeleton() {
  return (
    <Card className="p-lg" aria-hidden>
      <Skeleton className="h-6 w-3/4 bg-surface-strong" />
      <Skeleton className="mt-3 h-4 w-1/3" />
      <div className="mt-6 space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </Card>
  );
}

export function ContentDetailView({ contentId }: { contentId: string }) {
  const { data: content, isLoading, error, reload } = useApiQuery<ContentDetail>(
    `/Contents/GetContent/${encodeURIComponent(contentId)}`,
  );
  const createdAt = content ? formatDate(content.createdAt) : "";

  return (
    <section className="py-6" aria-busy={isLoading}>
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

      {isLoading ? <ContentDetailSkeleton /> : null}

      {!isLoading && error ? (
        <StateCard
          icon={AlertCircle}
          tone="danger"
          description={error}
          action={
            <Button variant="outline" onClick={reload}>
              <RefreshCw aria-hidden className="size-4" />
              تلاش دوباره
            </Button>
          }
        />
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

            {createdAt ? (
              <div className="mt-3 flex items-center gap-1.5 text-text-subtle">
                <CalendarDays aria-hidden className="size-4" />
                <Text as="span" variant="body-sm" tone="subtle">
                  {createdAt}
                </Text>
              </div>
            ) : null}

            <ContentTags tags={content.tags} />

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
