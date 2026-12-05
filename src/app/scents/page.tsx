import type { Metadata } from "next";
import { BEADS } from "@/lib/catalog";
import { FAMILIES } from "@/lib/presets";
import { PageHead, Reveal } from "@/components/ui";
export const metadata: Metadata = { title: "Scents" };
export default function Page() {
  return (
    <>
      <PageHead eyebrow="Scent families" title="Every colour has a fragrance.">Seven families, each paired with a signature scent. Blend them by mixing colours on your bracelet.</PageHead>
      <div className="mx-auto grid max-w-6xl gap-5 px-5 py-14 md:grid-cols-2">
        {Object.entries(FAMILIES).map(([k, f], i) => (
          <Reveal key={k} delay={(i % 2) * 0.1}>
            <div className="h-full rounded-3xl border border-line bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center gap-3"><span className="h-3 w-3 rounded-full" style={{ background: f.swatch }} /><p className="text-sm font-semibold uppercase tracking-widest text-leaf">{f.label}</p></div>
              <h2 className="mt-3 font-serif text-3xl">{f.scent}</h2><p className="mt-1 text-ink/60">{f.notes}</p>
              <div className="mt-5 flex gap-2">{BEADS.filter((b) => b.family === k).map((b) => <img key={b.id} src={`/img/beads/${b.id}.png`} alt={b.name} className="h-9 w-9 object-contain" />)}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
