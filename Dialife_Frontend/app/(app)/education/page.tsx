import type { Metadata } from "next";

import { EducationContentList } from "@/components/education/EducationContentList";

export const metadata: Metadata = {
  title: "آموزش",
};

export default function EducationPage() {
  return <EducationContentList />;
}
