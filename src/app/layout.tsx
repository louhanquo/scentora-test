import type { Metadata } from "next";
import { Fraunces, Figtree } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });
export const metadata: Metadata = {
  title: { default: "SCENTORA · Scented bead bracelets", template: "%s · SCENTORA" },
  description: "Design your own scented bead bracelet: 56 beads, 33 bands and straps, 6 hardware finishes.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${figtree.variable}`}>
      <body><Nav /><main>{children}</main><Footer /></body>
    </html>
  );
}
