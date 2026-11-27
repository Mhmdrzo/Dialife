"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Pill,
  PillBottle,
  RefreshCw,
  Search,
  UtensilsCrossed,
  XCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import {
  Badge,
  Button,
  Card,
  Input,
  Skeleton,
  StateCard,
  Text,
} from "@/components/ui";
import type { BadgeVariant } from "@/components/ui";
import { useApiQuery } from "@/hooks/use-api-query";
import { cn } from "@/lib/cn";
import { toPersianDigits } from "@/lib/format";
import type { FoodSuggestion, FoodSuggestionTag } from "@/types/food";

type Tab = "nutrition" | "medications";

const tabs: { id: Tab; label: string; icon: LucideIcon }[] = [
  { id: "nutrition", label: "تغذیه و رژیم غذایی", icon: UtensilsCrossed },
  { id: "medications", label: "مدیریت و یادآور داروها", icon: Pill },
];

interface TagStyle {
  label: string;
  variant: BadgeVariant;
  icon: LucideIcon;
  iconClassName: string;
}

const tagStyles: Record<FoodSuggestionTag, TagStyle> = {
  Allowed: {
    label: "مجاز",
    variant: "success",
    icon: CheckCircle2,
    iconClassName: "bg-success-soft text-success-strong",
  },
  WithCaution: {
    label: "با احتیاط مصرف شود",
    variant: "secondary",
    icon: AlertTriangle,
    iconClassName: "bg-secondary-soft text-secondary",
  },
  Forbidden: {
    label: "غیرمجاز",
    variant: "danger",
    icon: XCircle,
    iconClassName: "bg-danger-soft text-danger-strong",
  },
};

type FoodFilter = "all" | FoodSuggestionTag;

const foodFilters: { id: FoodFilter; label: string }[] = [
  { id: "all", label: "همه" },
  { id: "Allowed", label: "غذاهای مجاز و مفید" },
  { id: "WithCaution", label: "با احتیاط مصرف شود" },
  { id: "Forbidden", label: "غذاهای غیرمجاز" },
];

function FoodCard({ food }: { food: FoodSuggestion }) {
  const tag = tagStyles[food.tag];
  const TagIcon = tag.icon;

  return (
    <Card className="flex items-center gap-sm p-md">
      <p className="min-w-0 flex-1 text-center text-body-md font-semibold leading-6 text-text">
        {food.title}
      </p>

      <Badge variant={tag.variant} className="shrink-0">
        {tag.label}
      </Badge>

      <span
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full",
          tag.iconClassName,
        )}
      >
        <TagIcon aria-hidden className="size-5" />
      </span>
    </Card>
  );
}

function FoodListSkeleton() {
  return (
    <div className="space-y-3" aria-hidden>
      {[0, 1, 2, 3].map((item) => (
        <Card key={item} className="flex items-center gap-sm p-md">
          <Skeleton className="h-5 flex-1 bg-surface-strong" />
          <Skeleton className="h-7 w-20 rounded-full" />
          <Skeleton className="size-8 rounded-full" />
        </Card>
      ))}
    </div>
  );
}

function NutritionPanel() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<FoodFilter>("all");
  const { data, isLoading, error, reload } =
    useApiQuery<FoodSuggestion[]>("/FoodSuggestions/GetFoodSuggestions");

  const foods = useMemo(() => data ?? [], [data]);

  const filteredFoods = useMemo(() => {
    const term = search.trim().toLowerCase();

    return foods.filter((food) => {
      const matchesFilter = activeFilter === "all" || food.tag === activeFilter;
      const matchesSearch = !term || food.title.toLowerCase().includes(term);

      return matchesFilter && matchesSearch;
    });
  }, [foods, search, activeFilter]);

  return (
    <div className="space-y-md">
      <Input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="نام غذا یا میوه را جستجو کنید (مثال: موز، سیب)"
        aria-label="جستجوی غذا یا میوه"
        leadingIcon={<Search className="size-5" />}
        containerClassName="[&_input]:rounded-full [&_input]:bg-surface"
      />

      <div
        role="group"
        aria-label="فیلتر وضعیت غذا"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {foodFilters.map((filter) => {
          const active = activeFilter === filter.id;

          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveFilter(filter.id)}
              className={cn(
                "min-h-9 shrink-0 rounded-full px-4 text-label-lg transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring",
                active
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container-low text-text-muted hover:bg-surface-strong hover:text-primary-strong",
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-sm">
        <Text as="span" variant="label-lg" tone="muted">
          فهرست غذاها و میوه‌ها
        </Text>

        {!isLoading && !error ? (
          <Text as="span" variant="body-sm" tone="subtle">
            {toPersianDigits(filteredFoods.length)} خوراکی
          </Text>
        ) : null}
      </div>

      {isLoading ? <FoodListSkeleton /> : null}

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

      {!isLoading && !error && filteredFoods.length === 0 ? (
        <StateCard
          icon={Search}
          title={
            search.trim()
              ? "خوراکی پیدا نشد"
              : activeFilter !== "all"
                ? "خوراکی‌ای در این دسته نیست"
                : "هنوز خوراکی ثبت نشده است"
          }
          description={
            search.trim()
              ? "عبارت دیگری را جستجو کنید."
              : activeFilter !== "all"
                ? "فیلتر دیگری را انتخاب کنید."
                : "به‌زودی فهرست غذاها و میوه‌های مناسب در این بخش قرار می‌گیرد."
          }
        />
      ) : null}

      {!isLoading && !error && filteredFoods.length > 0 ? (
        <div className="space-y-3">
          {filteredFoods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function MedicationsNutritionView() {
  const [activeTab, setActiveTab] = useState<Tab>("nutrition");

  return (
    <section className="py-6">
      <div
        role="tablist"
        aria-label="تغذیه و دارو"
        className="grid grid-cols-2 gap-1 rounded-xl border border-border bg-surface-muted p-1"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${tab.id}-panel`}
              id={`${tab.id}-tab`}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex min-h-control items-center justify-center gap-2 rounded-lg px-3 text-label-lg transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring",
                active
                  ? "bg-primary text-on-primary shadow-level-1"
                  : "text-text-muted hover:bg-surface hover:text-primary-strong",
              )}
            >
              <Icon aria-hidden className="size-5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${activeTab}-panel`}
        aria-labelledby={`${activeTab}-tab`}
        className="mt-lg"
      >
        {activeTab === "nutrition" ? <NutritionPanel /> : <MedicationPanel />}
      </div>
    </section>
  );
}

function MedicationPanel() {
  return (
    <StateCard
      icon={PillBottle}
      title="بخش داروها به‌زودی"
      description="مدیریت و یادآور داروها هنوز آماده نشده است."
    />
  );
}
