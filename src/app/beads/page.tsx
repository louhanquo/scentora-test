import type { Metadata } from "next";
import BeadGrid from "@/components/BeadGrid";
import { PageHead } from "@/components/ui";
export const metadata: Metadata = { title: "Beads" };
export default function Page() {
  return (
    <>
      <PageHead eyebrow="The bead library" title="56 colours, one for every mood.">From deep onyx to opalescent crystal. Tap a bead to see its scent and what pairs well with it.</PageHead>
      <div className="mx-auto max-w-6xl px-5 py-12"><BeadGrid /></div>
    </>
  );
}
