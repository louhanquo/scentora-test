"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cta } from "./ui";

const LINKS = [["Builder", "/builder"], ["Beads", "/beads"], ["Bands", "/bands"], ["Collections", "/collections"], ["Scents", "/scents"], ["About", "/about"]];
export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <motion.header initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-line/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="font-serif text-xl tracking-[.28em] text-forest">SCENTORA</Link>
        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map(([l, h]) => (
            <Link key={h} href={h} className="relative rounded-full px-4 py-2 text-sm text-ink/80 transition-colors hover:text-forest">
              {path.startsWith(h) && <motion.span layoutId="pill" className="absolute inset-0 -z-10 rounded-full bg-mint" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
              {l}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block"><Cta href="/builder">Build yours</Cta></div>
        <button className="p-2 md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
          <motion.span className="block h-0.5 w-6 bg-ink" animate={{ rotate: open ? 45 : 0, y: open ? 4 : 0 }} />
          <motion.span className="mt-2 block h-0.5 w-6 bg-ink" animate={{ rotate: open ? -45 : 0, y: open ? -6 : 0 }} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line md:hidden">
            <div className="flex flex-col p-4">
              {LINKS.map(([l, h], i) => (
                <motion.div key={h} initial={{ x: -16, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}>
                  <Link href={h} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 transition-colors hover:bg-mint">{l}</Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
