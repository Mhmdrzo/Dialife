"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  BookOpen,
  ChevronLeft,
  RefreshCw,
} from "lucide-react";

import { Badge, Button, Card, Heading, Text } from "@/components/ui";
import { apiGet, getApiErrorMessage } from "@/lib/api";
import type { ContentListItem } from "@/types/content";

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
            <h2 className="text-headline-md text-text">{content.title}</h2>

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

        {content.tags.length > 0 ? (
          <div className="mt-md flex flex-wrap gap-2">
            {content.tags.map((tag) => (
              <Badge key={tag.id} variant="primary">
                {tag.name}
              </Badge>
            ))}
          </div>
        ) : null}
      </Card>
    </Link>
  );
}

function ListSkeleton() {
  return (
    <div className="space-y-3" aria-hidden>
      {[0, 1, 2].map((item) => (
        <Card key={item} className="animate-pulse p-lg">
          <div className="h-5 w-2/3 rounded-base bg-surface-strong" />
          <div className="mt-3 h-4 w-full rounded-base bg-surface-muted" />
          <div className="mt-2 h-4 w-4/5 rounded-base bg-surface-muted" />
          <div className="mt-4 flex gap-2">
            <div className="h-6 w-16 rounded-full bg-surface-muted" />
            <div className="h-6 w-20 rounded-full bg-surface-muted" />
          </div>
        </Card>
      ))}
    </div>
  );
}

export function EducationContentList() {
  const [contents, setContents] = useState<ContentListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadContents() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await apiGet<ContentListItem[]>(
          "/Contents/GetContents",
          { signal: controller.signal },
        );

        setContents(data);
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

    void loadContents();

    return () => controller.abort();
  }, [reloadKey]);

  return (
    <section className="py-6">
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

      {isLoading ? <ListSkeleton /> : null}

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

      {!isLoading && !error && contents.length === 0 ? (
        <Card className="p-lg text-center">
          <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-primary-subtle text-primary-strong">
            <BookOpen aria-hidden className="size-5" />
          </span>

          <Heading as="h2" size="md" className="mt-md">
            هنوز مطلبی منتشر نشده است
          </Heading>

          <Text tone="muted" className="mt-1">
            به‌زودی مطالب آموزشی جدید در این بخش قرار می‌گیرد.
          </Text>
        </Card>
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
