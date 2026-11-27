import type { Metadata } from "next";

import { MedicationsNutritionView } from "@/components/nutrition/MedicationsNutritionView";

export const metadata: Metadata = {
  title: "تغذیه و دارو",
};

export default function MedicationsNutritionPage() {
  return <MedicationsNutritionView />;
}
