import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "پروفایل",
};

export default function ProfilePage() {
  return (
    <section className="py-6">
      <h2 className="text-xl font-bold text-[#131b2e]">پروفایل</h2>
    </section>
  );
}
