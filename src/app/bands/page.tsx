import type { Metadata } from "next";
import Link from "next/link";
import { BANDS, HARDWARE } from "@/lib/catalog";
import { PageHead, Reveal } from "@/components/ui";
export const metadata: Metadata = { title: "Bands & straps" };
export default function Page() {
  return (
    <>
      <PageHead eyebrow="The band collection" title="Nine metals. Twenty-four straps. Six finishes.">Polished and brushed metals, chains, genuine and braided leather, suede, silk, nylon and paracord, finished with matching hardware.</PageHead>
      <div className="mx-auto max-w-6xl space-y-16 px-5 py-12">
        {(["metal", "strap"] as const).map((g) => (
          <section key={g}>
            <Reveal><h2 className="font-serif text-3xl">{g === "metal" ? "Metal bands" : "Leather & strap options"}</h2></Reveal>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {BANDS.filter((b) => b.group === g).map((b, i) => (
                <Reveal key={b.id} delay={(i % 4) * 0.06}>
                  <Link href={`/builder?band=${b.id}`} className="group block rounded-2xl border border-line bg-white p-4 transition-all hover:-translate-y-1 hover:border-sage hover:shadow-lg">
                    <img src={`/img/bands/${b.id}.png`} alt={b.name} className="h-24 w-full object-contain transition-transform duration-300 group-hover:scale-105" />
                    <p className="mt-2 text-center text-sm">{b.name}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
        <section>
          <Reveal><h2 className="font-serif text-3xl">Hardware</h2></Reveal>
          <div className="mt-6 grid grid-cols-3 gap-4 md:grid-cols-6">
            {HARDWARE.map((h, i) => (
              <Reveal key={h.id} delay={i * 0.06}><div className="rounded-2xl border border-line bg-mist p-4 text-center transition-transform hover:-translate-y-1"><img src={`/img/hardware/${h.id}.png`} alt={h.name} className="mx-auto h-12 object-contain" /><p className="mt-2 text-sm">{h.name}</p></div></Reveal>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
