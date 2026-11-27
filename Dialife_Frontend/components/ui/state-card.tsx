import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

import { Card } from "./card";
import { Heading, Text } from "./typography";

export type StateCardTone = "danger" | "primary";

const toneClasses: Record<StateCardTone, string> = {
  danger: "bg-danger-soft text-danger-strong",
  primary: "bg-primary-subtle text-primary-strong",
};

export interface StateCardProps {
  icon: LucideIcon;
  tone?: StateCardTone;
  title?: string;
  description: ReactNode;
  action?: ReactNode;
  className?: string;
}

/** Centered card for empty, error and other full-section states. */
export function StateCard({
  icon: Icon,
  tone = "primary",
  title,
  description,
  action,
  className,
}: StateCardProps) {
  return (
    <Card className={cn("p-lg text-center", className)}>
      <span
        className={cn(
          "mx-auto flex size-11 items-center justify-center rounded-full",
          toneClasses[tone],
        )}
      >
        <Icon aria-hidden className="size-5" />
      </span>

      {title ? (
        <Heading as="h2" size="md" className="mt-md">
          {title}
        </Heading>
      ) : null}

      <Text tone="muted" className={title ? "mt-1" : "mt-md"}>
        {description}
      </Text>

      {action ? <div className="mt-md">{action}</div> : null}
    </Card>
  );
}
