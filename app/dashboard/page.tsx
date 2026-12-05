import type { Metadata } from "next";
import TimeblocksShell from "@/components/TimeblocksShell";
import TimeblocksDashboard from "@/components/TimeblocksDashboard";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your private schedule overview.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <TimeblocksShell>
      <TimeblocksDashboard />
    </TimeblocksShell>
  );
}
