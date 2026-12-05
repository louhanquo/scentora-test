"use client";
import { motion, AnimatePresence } from "framer-motion";
import { BANDS } from "@/lib/catalog";

const AR = 400 / 900;
export function Bracelet({ band, beads, hardware, className = "" }: { band: string; beads: string[]; hardware: string; className?: string }) {
  const b = BANDS.find((x) => x.id === band) ?? BANDS[0];
  const at = (x: number) => ({
    left: `${x * 100}%`, top: `${(b.a * x * x + b.b * x + b.c) * 100}%`,
    rotate: (Math.atan(AR * (2 * b.a * x + b.b)) * 180) / Math.PI,
  });
  const n = beads.length, step = n > 6 ? 0.1 : 0.112;
  return (
    <div className={`relative w-full select-none ${className}`} style={{ aspectRatio: "900 / 400" }}>
      <AnimatePresence>
        <motion.img key={b.id} src={`/img/bands/${b.id}.png`} alt={b.name} draggable={false}
          className="absolute inset-0 h-full w-full drop-shadow-[0_14px_16px_rgba(12,34,24,.16)]"
          initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} />
      </AnimatePresence>
      {b.group === "strap" && [0.045, 0.955].map((x) => (
        <motion.img key={`${hardware}-${x}`} src={`/img/hardware/${hardware}.png`} alt="" draggable={false}
          className="absolute w-[6.5%]" style={{ x: "-50%", y: "-50%", ...at(x) }}
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }} />
      ))}
      <AnimatePresence>
        {beads.map((id, i) => {
          const p = at(0.5 + (i - (n - 1) / 2) * step);
          return (
            <motion.img key={`${i}-${id}`} src={`/img/beads/${id}.png`} alt="" draggable={false}
              className="absolute w-[10.5%] drop-shadow-[0_6px_6px_rgba(12,34,24,.25)]" style={{ x: "-50%", y: "-50%" }}
              initial={{ scale: 0, opacity: 0, ...p }} animate={{ scale: 1, opacity: 1, ...p }} exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 18, delay: i * 0.04 }} />
          );
        })}
      </AnimatePresence>
    </div>
  );
}
