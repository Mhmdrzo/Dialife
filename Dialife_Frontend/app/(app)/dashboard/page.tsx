import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "خانه",
};

export default function DashboardPage() {
  return (
    <section className="py-6">
      <h2 className="text-xl font-bold text-[#131b2e]">خانه</h2>
    </section>
  );
}
