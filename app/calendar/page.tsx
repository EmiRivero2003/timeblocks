import type { Metadata } from "next";
import TimeblocksShell from "@/components/TimeblocksShell";
import BlockManager from "@/components/BlockManager";

export const metadata: Metadata = {
  title: "My Calendar",
  description: "Your private TimeBlocks schedule.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <TimeblocksShell>
      <BlockManager />
    </TimeblocksShell>
  );
}
