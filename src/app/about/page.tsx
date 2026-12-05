import type { Metadata } from "next";
import { Cta, PageHead, Reveal } from "@/components/ui";
export const metadata: Metadata = { title: "About" };
const VALUES = [["Made to be personal", "No two bracelets need to match. Colour, band and scent are all yours to choose."], ["Thoughtful materials", "Recycled-plastic beads, ceramic scent inserts and durable bands that are easy to swap."], ["Scent that lasts", "Refillable inserts keep each bead fragrant, so your favourite stays your favourite."]];
export default function Page() {
  return (
    <>
      <PageHead eyebrow="About SCENTORA" title="More than a bracelet.">SCENTORA turns a simple bead bracelet into something you can see, wear and smell.</PageHead>
      <div className="mx-auto grid max-w-6xl gap-5 px-5 py-14 md:grid-cols-3">
        {VALUES.map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.1}><div className="h-full rounded-3xl border border-line bg-mist p-7 transition-transform hover:-translate-y-1"><h2 className="font-serif text-2xl">{t}</h2><p className="mt-3 text-ink/65">{d}</p></div></Reveal>
        ))}
      </div>
      <Reveal className="mx-auto max-w-6xl px-5 pb-10"><div className="rounded-3xl bg-forest p-10 text-center text-white"><h2 className="font-serif text-3xl">Ready to design yours?</h2><div className="mt-6"><Cta href="/builder" variant="light">Open the builder →</Cta></div></div></Reveal>
    </>
  );
}
