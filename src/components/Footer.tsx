import Link from "next/link";
const COLS: [string, [string, string][]][] = [
  ["Shop", [["Builder", "/builder"], ["Beads", "/beads"], ["Bands & straps", "/bands"], ["Collections", "/collections"]]],
  ["Discover", [["Scents", "/scents"], ["About", "/about"]]],
];
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-mist">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-serif text-xl tracking-[.28em] text-forest">SCENTORA</p>
          <p className="mt-3 max-w-xs text-sm text-ink/60">One bead. One scent. Endless possibilities. More than a bracelet.</p>
        </div>
        {COLS.map(([t, ls]) => (
          <div key={t}>
            <p className="text-sm font-semibold">{t}</p>
            <ul className="mt-3 space-y-2 text-sm text-ink/60">{ls.map(([l, h]) => <li key={h}><Link href={h} className="transition-colors hover:text-forest">{l}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <p className="border-t border-line py-5 text-center text-xs text-ink/50">© {new Date().getFullYear()} SCENTORA · Prototype</p>
    </footer>
  );
}
