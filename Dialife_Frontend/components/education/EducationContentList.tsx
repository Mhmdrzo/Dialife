"use client";

import Link from "next/link";
import {
  AlertCircle,
  BookOpen,
  ChevronLeft,
  RefreshCw,
} from "lucide-react";

import {
  Button,
  Card,
  Heading,
  Skeleton,
  StateCard,
  Text,
} from "@/components/ui";
import { useApiQuery } from "@/hooks/use-api-query";
import type { ContentListItem } from "@/types/content";

import { ContentTags } from "./ContentTags";

function ContentCard({ content }: { content: ContentListItem }) {
  return (
    <Link
      href={`/education/${content.id}`}
      className="group block rounded-lg focus-visible:outline-none"
      aria-label={`مطالعه ${content.title}`}
    >
      <Card
        variant="interactive"
        className="p-lg transition-colors group-hover:border-primary/40"
      >
        <div className="flex items-start justify-between gap-md">
          <div className="min-w-0">
            <Heading as="h2" size="md">
              {content.title}
            </Heading>

            {content.summary ? (
              <p className="mt-2 line-clamp-3 text-body-md text-text-muted">
                {content.summary}
              </p>
            ) : null}
          </div>

          <span className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-primary-strong">
            <ChevronLeft aria-hidden className="size-5" />
          </span>
        </div>

        <ContentTags tags={content.tags} />
      </Card>
    </Link>
  );
}

function ContentListSkeleton() {
  return (
    <div className="space-y-3" aria-hidden>
      {[0, 1, 2].map((item) => (
        <Card key={item} className="p-lg">
          <Skeleton className="h-5 w-2/3 bg-surface-strong" />
          <Skeleton className="mt-3 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-4/5" />
          <div className="mt-4 flex gap-2">
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>
        </Card>
      ))}
    </div>
  );
}

export function EducationContentList() {
  const { data, isLoading, error, reload } =
    useApiQuery<ContentListItem[]>("/Contents/GetContents");
  const contents = data ?? [];

  return (
    <section className="py-6" aria-busy={isLoading}>
      <header className="mb-lg">
        <div className="flex items-center gap-sm">
          <span className="flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary-strong">
            <BookOpen aria-hidden className="size-5" />
          </span>

          <Heading as="h1" size="lg">
            آموزش
          </Heading>
        </div>

        <Text tone="muted" className="mt-2">
          مطالب کوتاه و کاربردی برای مراقبت بهتر از کلیه‌ها
        </Text>
      </header>

      {isLoading ? <ContentListSkeleton /> : null}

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

      {!isLoading && !error && contents.length === 0 ? (
        <StateCard
          icon={BookOpen}
          title="هنوز مطلبی منتشر نشده است"
          description="به‌زودی مطالب آموزشی جدید در این بخش قرار می‌گیرد."
        />
      ) : null}

      {!isLoading && !error && contents.length > 0 ? (
        <div className="space-y-3">
          {contents.map((content) => (
            <ContentCard key={content.id} content={content} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
