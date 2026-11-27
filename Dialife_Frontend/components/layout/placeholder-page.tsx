import { Heading } from "@/components/ui";

/** Temporary page body for routes whose feature work has not landed yet. */
export function PlaceholderPage({ title }: { title: string }) {
  return (
    <section className="py-6">
      <Heading as="h2" size="lg">
        {title}
      </Heading>
    </section>
  );
}
