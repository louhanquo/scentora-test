"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { PRESETS } from "@/lib/presets";
import { Bracelet } from "./Bracelet";
import { Cta, Float } from "./ui";

const WORDS = "A bracelet that smells as good as it looks.".split(" ");
const FLOATS: [string, string, number][] = [
  ["rose", "left-[6%] top-[14%] w-14", 0], ["sage", "right-[8%] top-[12%] w-12", 0.6], ["lilac", "left-[13%] top-[44%] w-10", 1.2],
  ["amber", "right-[11%] top-[40%] w-16", 0.3], ["opal", "left-[3%] top-[30%] w-9", 0.9], ["denim", "right-[3%] top-[26%] w-10", 1.5],
];
const wrap: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } } };
const word: Variants = { hidden: { opacity: 0, y: 30, filter: "blur(8px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: "easeOut" } } };

export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % PRESETS.length), 4200); return () => clearInterval(t); }, []);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const p = PRESETS[i];
  return (
    <section ref={ref} className="relative overflow-hidden bg-[radial-gradient(60%_50%_at_50%_0%,#e8f4ec_0%,#fff_70%)] pb-20 pt-16 md:pt-24">
      <div className="dots absolute inset-0 opacity-40 [mask-image:linear-gradient(#000,transparent_70%)]" />
      {FLOATS.map(([id, pos, d]) => (
        <motion.div key={id} className={`absolute hidden md:block ${pos}`} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 + d * 0.3, type: "spring" }}>
          <Float delay={d} amp={14}><img src={`/img/beads/${id}.png`} alt="" className="w-full drop-shadow-xl" /></Float>
        </motion.div>
      ))}
      <div className="relative mx-auto max-w-4xl px-5 text-center">
        <motion.h1 variants={wrap} initial="hidden" animate="show" className="mt-6 font-serif text-5xl leading-[1.05] md:text-7xl">
          {WORDS.map((w, k) => <motion.span key={k} variants={word} className={`mr-[.25em] inline-block ${k === 3 ? "italic text-leaf" : ""}`}>{w}</motion.span>)}
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="mx-auto mt-6 max-w-xl text-lg text-ink/70">
          Design a scented bead bracelet: choose your band, thread your beads and pick the fragrance that goes with them.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }} className="mt-8 flex flex-wrap justify-center gap-3">
          <Cta href="/builder">Start building →</Cta><Cta href="/beads" variant="ghost">Explore beads</Cta>
        </motion.div>
      </div>
      <motion.div style={{ scale, y }} initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.8 }} className="relative mx-auto mt-14 max-w-3xl px-5">
        <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_40px_80px_-30px_rgba(20,83,45,.35)]">
          <div className="flex items-center gap-2 border-b border-line bg-mist px-4 py-3">
            {[0, 1, 2].map((d) => <span key={d} className="h-2.5 w-2.5 rounded-full bg-line" />)}
            <span className="ml-3 text-xs text-ink/50">Bracelet studio · {p.name}</span>
          </div>
          <div className="dots bg-gradient-to-b from-mist to-white p-6 md:p-10"><Bracelet band={p.band} beads={p.beads} hardware="silver" /></div>
          <div className="flex flex-wrap justify-center gap-2 border-t border-line p-4">
            {PRESETS.map((x, k) => (
              <button key={x.id} onClick={() => setI(k)} className="relative rounded-full px-4 py-1.5 text-sm">
                {k === i && <motion.span layoutId="heroChip" className="absolute inset-0 rounded-full bg-mint" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                <span className={`relative ${k === i ? "text-forest" : "text-ink/60"}`}>{x.name}</span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
