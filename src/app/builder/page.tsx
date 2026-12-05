import type { Metadata } from "next";
import Simulator from "@/components/Simulator";
import { PageHead } from "@/components/ui";
export const metadata: Metadata = { title: "Builder" };
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  return (
    <>
      <PageHead eyebrow="Bracelet studio" title="Design your bracelet, bead by bead.">Pick a band, thread up to seven beads and choose hardware. Your scent profile updates as you go.</PageHead>
      <div className="mx-auto max-w-6xl px-5 py-10"><Simulator preset={sp.preset} bead={sp.bead} band={sp.band} /></div>
    </>
  );
}
