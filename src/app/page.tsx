import Link from "next/link";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import { Reveal, Cta, Float } from "@/components/ui";
import { PRESETS, FAMILIES } from "@/lib/presets";

const STATS: [string, string][] = [["56", "bead colours"], ["33", "bands & straps"], ["6", "hardware finishes"], ["7", "scent families"]];
const STEPS = [["Choose your band", "Polished metal, braided leather, suede, silk or chain. Swap it any time."], ["Thread your beads", "Mix up to seven beads from soft pastels to deep jewel tones."], ["Wear your scent", "Each colour family carries its own fragrance, so your design is your signature."]];
export default function Home() {
  return (
    <>
      <Hero />
      <section className="py-14"><Marquee /><div className="mt-6"><Marquee reverse /></div></section>
      <section className="mx-auto max-w-6xl px-5">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {STATS.map(([n, l], i) => (
            <Reveal key={l} delay={i * 0.08}><div className="rounded-2xl border border-line bg-mist p-6 text-center transition-transform hover:-translate-y-1"><p className="font-serif text-4xl text-forest">{n}</p><p className="mt-1 text-sm text-ink/60">{l}</p></div></Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto mt-28 max-w-6xl px-5">
        <Reveal><p className="text-sm font-semibold uppercase tracking-[.2em] text-leaf">Collections</p><h2 className="mt-2 max-w-xl font-serif text-4xl md:text-5xl">Four palettes to start from</h2></Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {PRESETS.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 0.1}>
              <Link href={`/builder?preset=${p.id}`} className="group block overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-xl">
                <div className="overflow-hidden bg-[#f3ede4]"><img src={`/img/photos/${p.id}.jpg`} alt={p.name} className="w-full transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="flex items-center justify-between p-5"><div><p className="font-serif text-xl">{p.name}</p><p className="text-sm text-ink/60">{p.blurb}</p></div><span className="text-leaf transition-transform group-hover:translate-x-1">→</span></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto mt-28 max-w-6xl px-5">
        <Reveal><p className="text-sm font-semibold uppercase tracking-[.2em] text-leaf">How it works</p><h2 className="mt-2 font-serif text-4xl md:text-5xl">Three steps to your signature</h2></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {STEPS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.12}><div className="h-full rounded-3xl border border-line bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mint font-serif text-forest">{i + 1}</span>
              <h3 className="mt-5 font-serif text-2xl">{t}</h3><p className="mt-2 text-ink/65">{d}</p></div></Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto mt-28 grid max-w-6xl gap-4 px-5 md:grid-cols-3">
        {["wrist-1", "stone", "wrist-2"].map((n, i) => (
          <Reveal key={n} delay={i * 0.1}><div className="overflow-hidden rounded-3xl"><img src={`/img/photos/${n}.jpg`} alt="SCENTORA bracelet" className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105" /></div></Reveal>
        ))}
      </section>
      <section className="mx-auto mt-28 max-w-6xl px-5">
        <Reveal><div className="relative overflow-hidden rounded-[2rem] bg-forest px-8 py-16 text-center text-white md:py-24">
          <Float className="absolute left-[8%] top-[18%] hidden w-14 md:block"><img src="/img/beads/mint.png" alt="" /></Float>
          <Float delay={1} className="absolute right-[9%] bottom-[20%] hidden w-16 md:block"><img src="/img/beads/blush.png" alt="" /></Float>
          <h2 className="mx-auto max-w-2xl font-serif text-4xl md:text-5xl">Your scent, your colours, your band.</h2>
          <p className="mx-auto mt-4 max-w-md text-white/70">Open the builder and design your bracelet in under a minute.</p>
          <div className="mt-8"><Cta href="/builder" variant="light">Open the builder →</Cta></div>
          <p className="mt-6 text-xs text-white/50">{Object.values(FAMILIES).map((f) => f.scent).join(" · ")}</p>
        </div></Reveal>
      </section>
    </>
  );
}
