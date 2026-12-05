"use client";
import { motion } from "framer-motion";
import { BEADS } from "@/lib/catalog";
export default function Marquee({ reverse = false }: { reverse?: boolean }) {
  const list = reverse ? [...BEADS].reverse() : BEADS;
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <motion.div className="flex w-max" animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }} transition={{ duration: 70, ease: "linear", repeat: Infinity }}>
        {[...list, ...list].map((b, i) => <img key={i} src={`/img/beads/${b.id}.png`} alt="" className="mr-6 h-14 w-14 object-contain" />)}
      </motion.div>
    </div>
  );
}
