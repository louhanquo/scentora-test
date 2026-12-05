import type { Metadata } from "next";
import { PRESETS } from "@/lib/presets";
import { Cta, PageHead, Reveal } from "@/components/ui";
export const metadata: Metadata = { title: "Collections" };
export default function Page() {
  return (
    <>
      <PageHead eyebrow="Curated sets" title="Four palettes, ready to wear.">Start with a ready-made look and make it yours in the builder.</PageHead>
      <div className="mx-auto max-w-6xl space-y-20 px-5 py-14">
        {PRESETS.map((p, i) => (
          <div key={p.id} className="grid items-center gap-10 md:grid-cols-2">
            <Reveal className={i % 2 ? "md:order-2" : ""}><div className="overflow-hidden rounded-3xl bg-[#f3ede4]"><img src={`/img/photos/${p.id}.jpg`} alt={p.name} className="w-full transition-transform duration-700 hover:scale-105" /></div></Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-serif text-4xl">{p.name}</h2><p className="mt-3 text-lg text-ink/65">{p.blurb}</p>
              <div className="mt-6 flex flex-wrap gap-2">{p.beads.map((b) => <img key={b} src={`/img/beads/${b}.png`} alt={b} className="h-11 w-11 object-contain transition-transform hover:-translate-y-1 hover:scale-110" />)}</div>
              <div className="mt-8"><Cta href={`/builder?preset=${p.id}`}>Open in builder →</Cta></div>
            </Reveal>
          </div>
        ))}
      </div>
    </>
  );
}
