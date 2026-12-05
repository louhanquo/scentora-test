"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
export function Cta({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "ghost" | "light" }) {
  return (
    <motion.span whileHover={{ y: -2, scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
      <Link href={href} className={`btn btn-${variant}`}>{children}</Link>
    </motion.span>
  );
}
export function Float({ children, delay = 0, amp = 10, className = "" }: { children: ReactNode; delay?: number; amp?: number; className?: string }) {
  return (
    <motion.div className={className} animate={{ y: [0, -amp, 0] }} transition={{ duration: 5, delay, repeat: Infinity, ease: "easeInOut" }}>
      {children}
    </motion.div>
  );
}
export function PageHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line/60 bg-gradient-to-b from-mist to-white">
      <div className="dots absolute inset-0 opacity-40 [mask-image:linear-gradient(#000,transparent)]" />
      <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-24">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-sm font-semibold uppercase tracking-[.2em] text-leaf">{eyebrow}</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.6 }} className="mt-3 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">{title}</motion.h1>
        {children && <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.6 }} className="mt-5 max-w-2xl text-lg text-ink/70">{children}</motion.div>}
      </div>
    </section>
  );
}
