import { Activity } from "lucide-react";

import { Container, Text } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { toPersianDigits } from "@/lib/format";

export function SiteFooter() {
  return (
    <footer className="border-t border-separator bg-surface">
      <Container className="flex flex-col gap-md py-xl sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-base bg-primary-subtle text-primary">
            <Activity aria-hidden className="size-4" />
          </span>
          <Text as="span" variant="label-lg" tone="muted">
            {siteConfig.nameFa} — {siteConfig.tagline}
          </Text>
        </div>

        <Text as="p" variant="body-sm" tone="subtle">
          © {toPersianDigits(new Date().getFullYear())} {siteConfig.name} — بنیاد
          فرانت‌اند
        </Text>
      </Container>
    </footer>
  );
}
