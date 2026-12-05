"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BEADS, BANDS, HARDWARE } from "@/lib/catalog";
import { FAMILIES, PRESETS, MAX_BEADS } from "@/lib/presets";
import { Bracelet } from "./Bracelet";

const TABS = ["beads", "bands", "hardware"] as const;
export default function Simulator({ preset, bead, band }: { preset?: string; bead?: string; band?: string }) {
  const p = PRESETS.find((x) => x.id === preset);
  const [bandId, setBand] = useState(BANDS.some((b) => b.id === band) ? (band as string) : (p?.band ?? "polished-silver"));
  const [beads, setBeads] = useState<string[]>(p?.beads ?? (BEADS.some((b) => b.id === bead) ? [bead as string] : ["vanilla", "sage", "blush"]));
  const [hw, setHw] = useState("silver");
  const [tab, setTab] = useState<(typeof TABS)[number]>("beads");
  const [fam, setFam] = useState("all");
  const [active, setActive] = useState<number | null>(null);
  const band_ = BANDS.find((b) => b.id === bandId)!;

  const add = (id: string) => {
    setBeads((b) => (active !== null && active < b.length ? b.map((x, i) => (i === active ? id : x)) : b.length < MAX_BEADS ? [...b, id] : [...b.slice(0, -1), id]));
    setActive(null);
  };
  const shuffle = () => setBeads(Array.from({ length: 4 + Math.floor(Math.random() * 4) }, () => BEADS[Math.floor(Math.random() * BEADS.length)].id));
  const prof = useMemo(() => {
    const m: Record<string, number> = {};
    beads.forEach((id) => { const f = BEADS.find((b) => b.id === id)!.family; m[f] = (m[f] || 0) + 1; });
    return Object.entries(m).sort((a, b) => b[1] - a[1]);
  }, [beads]);
  const shown = BEADS.filter((b) => fam === "all" || b.family === fam);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {PRESETS.map((x) => (
            <motion.button key={x.id} whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }} onClick={() => { setBeads(x.beads); setBand(x.band); setActive(null); }}
              className="rounded-full border border-line bg-white px-4 py-1.5 text-sm transition-colors hover:border-leaf hover:text-forest">{x.name}</motion.button>
          ))}
          <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }} onClick={shuffle} className="rounded-full bg-mint px-4 py-1.5 text-sm text-forest">Shuffle</motion.button>
          <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }} onClick={() => { setBeads([]); setActive(null); }} className="px-2 py-1.5 text-sm text-ink/50 hover:text-ink">Clear</motion.button>
        </div>
        <div className="dots overflow-hidden rounded-3xl border border-line bg-gradient-to-b from-mist to-white p-6 shadow-sm">
          <Bracelet band={bandId} beads={beads} hardware={hw} />
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {Array.from({ length: MAX_BEADS }).map((_, i) => {
            const id = beads[i];
            return (
              <div key={i} className="group relative">
                <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }} onClick={() => setActive(active === i ? null : i)} aria-label={`Slot ${i + 1}`}
                  className={`flex h-14 w-14 items-center justify-center rounded-full border-2 transition-colors ${active === i ? "border-leaf bg-mint" : id ? "border-line bg-white" : "border-dashed border-line bg-mist"}`}>
                  {id && <img src={`/img/beads/${id}.png`} alt="" className="w-9" />}
                </motion.button>
                {id && <button aria-label="Remove bead" onClick={() => { setBeads((b) => b.filter((_, j) => j !== i)); setActive(null); }}
                  className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-xs text-white opacity-80 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">×</button>}
              </div>
            );
          })}
        </div>
        <p className="mt-2 text-center text-xs text-ink/50">{active !== null ? `Pick a bead to replace slot ${active + 1}` : "Tap a bead to add it. Tap a slot to replace it."}</p>
        <div className="mt-5 rounded-2xl border border-line bg-white p-5">
          <div className="flex justify-between text-sm"><span className="font-semibold">Scent profile</span><span className="text-ink/60">{beads.length}/{MAX_BEADS} beads · {band_.name} · {hw.replace("-", " ")}</span></div>
          {prof.length ? prof.map(([f, c]) => (
            <div key={f} className="mt-3">
              <div className="flex justify-between gap-3 text-sm"><span>{FAMILIES[f].scent}</span><span className="truncate text-ink/50">{FAMILIES[f].notes}</span></div>
              <div className="mt-1 h-2 rounded-full bg-mint"><motion.div className="h-2 rounded-full" style={{ background: FAMILIES[f].swatch }} initial={{ width: 0 }} animate={{ width: `${(c / beads.length) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} /></div>
            </div>
          )) : <p className="mt-3 text-sm text-ink/50">Pick a bead to begin.</p>}
        </div>
      </div>

      <div className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <div className="flex gap-1 rounded-full bg-mist p-1">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className="relative flex-1 rounded-full py-2 text-sm font-medium capitalize">
              {tab === t && <motion.span layoutId="tabbg" className="absolute inset-0 rounded-full bg-white shadow" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="mt-5">
            {tab === "beads" && (<>
              <div className="mb-3 flex flex-wrap gap-1.5">
                {["all", ...Object.keys(FAMILIES)].map((f) => (
                  <button key={f} onClick={() => setFam(f)} className={`rounded-full px-3 py-1 text-xs transition-colors ${fam === f ? "bg-forest text-white" : "bg-mist text-ink/70 hover:bg-mint"}`}>{f === "all" ? "All 56" : FAMILIES[f].label}</button>
                ))}
              </div>
              <div className="grid max-h-[480px] grid-cols-5 gap-1 overflow-y-auto pr-1 sm:grid-cols-6">
                {shown.map((b) => {
                  const c = beads.filter((x) => x === b.id).length;
                  return (
                    <motion.button key={b.id} layout whileHover={{ scale: 1.14, y: -3 }} whileTap={{ scale: 0.9 }} onClick={() => add(b.id)} title={b.name}
                      className="relative flex aspect-square flex-col items-center justify-center rounded-xl transition-colors hover:bg-mint">
                      <img src={`/img/beads/${b.id}.png`} alt={b.name} className="w-9" />
                      {c > 0 && <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-forest text-[10px] text-white">{c}</span>}
                    </motion.button>
                  );
                })}
              </div>
            </>)}
            {tab === "bands" && (["metal", "strap"] as const).map((g) => (
              <div key={g} className="mb-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-leaf">{g === "metal" ? "Metal bands" : "Leather & straps"}</p>
                <div className="grid grid-cols-2 gap-2">
                  {BANDS.filter((b) => b.group === g).map((b) => (
                    <motion.button key={b.id} whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} onClick={() => setBand(b.id)}
                      className={`rounded-xl border p-2 text-left transition-colors ${bandId === b.id ? "border-leaf bg-mint" : "border-line hover:border-sage"}`}>
                      <img src={`/img/bands/${b.id}.png`} alt="" className="h-12 w-full object-contain" />
                      <span className="mt-1 block truncate text-xs">{b.name}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            ))}
            {tab === "hardware" && (<>
              <div className="grid grid-cols-3 gap-2">
                {HARDWARE.map((h) => (
                  <motion.button key={h.id} whileHover={{ y: -3 }} whileTap={{ scale: 0.95 }} onClick={() => setHw(h.id)}
                    className={`rounded-xl border p-3 transition-colors ${hw === h.id ? "border-leaf bg-mint" : "border-line hover:border-sage"}`}>
                    <img src={`/img/hardware/${h.id}.png`} alt="" className="mx-auto h-10 object-contain" />
                    <span className="mt-1 block text-xs">{h.name}</span>
                  </motion.button>
                ))}
              </div>
              <p className="mt-4 text-sm text-ink/60">Hardware caps the ends of leather, cord and chain straps. Metal bands have built-in end caps.</p>
            </>)}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
