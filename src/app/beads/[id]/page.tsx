import Link from "next/link";
import { notFound } from "next/navigation";
import { BEADS } from "@/lib/catalog";
import { FAMILIES } from "@/lib/presets";
import { Cta, Float, Reveal } from "@/components/ui";

export function generateStaticParams() { return BEADS.map((b) => ({ id: b.id })); }
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bead = BEADS.find((b) => b.id === id);
  if (!bead) notFound();
  const f = FAMILIES[bead.family];
  const pairs = BEADS.filter((b) => b.family === "neutral" && b.id !== id).slice(0, 5);
  const same = BEADS.filter((b) => b.family === bead.family && b.id !== id).slice(0, 5);
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <Link href="/beads" className="text-sm text-ink/60 transition-colors hover:text-forest">← All beads</Link>
      <div className="mt-8 grid items-center gap-10 md:grid-cols-2">
        <div className="dots flex aspect-square items-center justify-center rounded-[2rem] border border-line bg-gradient-to-b from-mist to-white">
          <Float amp={14}><img src={`/img/beads/${bead.id}.png`} alt={bead.name} className="w-56 drop-shadow-2xl md:w-72" /></Float>
        </div>
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[.2em] text-leaf">{f.label}</p>
          <h1 className="mt-2 font-serif text-5xl">{bead.name}</h1>
          <p className="mt-6 text-sm text-ink/50">Scent</p><p className="font-serif text-2xl">{f.scent}</p><p className="text-ink/60">{f.notes}</p>
          <div className="mt-8 flex gap-3"><Cta href={`/builder?bead=${bead.id}`}>Add to builder →</Cta><Cta href="/beads" variant="ghost">Browse more</Cta></div>
        </Reveal>
      </div>
      {[["Pairs well with", pairs], ["More from this family", same]].map(([t, l]) => (
        <Reveal key={t as string} className="mt-16"><h2 className="font-serif text-2xl">{t as string}</h2>
          <div className="mt-4 flex flex-wrap gap-3">{(l as typeof BEADS).map((b) => (
            <Link key={b.id} href={`/beads/${b.id}`} className="rounded-2xl border border-line p-3 text-center transition-all hover:-translate-y-1 hover:shadow-md"><img src={`/img/beads/${b.id}.png`} alt={b.name} className="mx-auto h-14" /><p className="mt-1 text-xs">{b.name}</p></Link>
          ))}</div></Reveal>
      ))}
    </div>
  );
}
