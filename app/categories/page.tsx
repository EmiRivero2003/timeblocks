import type { Metadata } from "next";
import TimeblocksShell from "@/components/TimeblocksShell";
import CategoryManager from "@/components/CategoryManager";

export const metadata: Metadata = {
  title: "Categories",
  description: "Manage your private schedule categories.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <TimeblocksShell>
      <CategoryManager />
    </TimeblocksShell>
  );
}
