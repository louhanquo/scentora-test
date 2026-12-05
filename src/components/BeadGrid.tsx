"use client";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BEADS } from "@/lib/catalog";
import { FAMILIES } from "@/lib/presets";

export default function BeadGrid() {
  const [fam, setFam] = useState("all");
  const [q, setQ] = useState("");
  const list = BEADS.filter((b) => (fam === "all" || b.family === fam) && b.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {["all", ...Object.keys(FAMILIES)].map((f) => (
          <button key={f} onClick={() => setFam(f)} className="relative rounded-full px-4 py-2 text-sm">
            {fam === f && <motion.span layoutId="famPill" className="absolute inset-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
            <span className={`relative transition-colors ${fam === f ? "text-white" : "text-ink/70"}`}>{f === "all" ? "All beads" : FAMILIES[f].label}</span>
          </button>
        ))}
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search beads…" className="ml-auto w-full rounded-full border border-line px-4 py-2 text-sm outline-none transition-shadow focus:shadow-[0_0_0_3px_#e8f4ec] sm:w-56" />
      </div>
      <motion.div layout className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {list.map((b) => (
            <motion.div key={b.id} layout initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }} transition={{ duration: 0.25 }}>
              <Link href={`/beads/${b.id}`} className="group block rounded-2xl border border-line bg-white p-4 text-center transition-all hover:-translate-y-1 hover:border-sage hover:shadow-lg">
                <img src={`/img/beads/${b.id}.png`} alt={b.name} className="mx-auto h-20 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                <p className="mt-3 text-sm font-medium">{b.name}</p>
                <p className="text-xs text-ink/50">{FAMILIES[b.family].scent}</p>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {!list.length && <p className="mt-10 text-center text-ink/50">No beads match that search.</p>}
    </div>
  );
}
