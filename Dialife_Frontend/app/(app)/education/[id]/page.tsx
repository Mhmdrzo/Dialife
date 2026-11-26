import type { Metadata } from "next";

import { ContentDetailView } from "@/components/education/ContentDetailView";

export const metadata: Metadata = {
  title: "مطالعه آموزش",
};

export default async function EducationContentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <ContentDetailView contentId={id} />;
}
