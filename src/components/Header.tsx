"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "./StoreProvider";

const NAV = [
  { href: "/shop/bras", label: "Bras" },
  { href: "/shop/panties", label: "Panties" },
  { href: "/shop/sets", label: "Sets" },
  { href: "/shop", label: "Shop All" },
  { href: "/size-guide", label: "Size Guide" },
];

export function Header() {
  const { priced, setBagOpen } = useStore();
  const count = priced.lines.reduce((sum, line) => sum + line.quantity, 0);
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0c090b]/90 backdrop-blur">
      <div className="bg-[#6b1d2a] px-4 py-2 text-center text-[11px] tracking-[0.18em] text-[#f6efe6] uppercase">
        Mix & Match Panties: 5 for $45 • Free Discreet Shipping $75+
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
        <button
          className="md:hidden text-sm tracking-widest uppercase text-[#e8d5b5]"
          onClick={() => setOpen((value) => !value)}
          aria-label="Open menu"
        >
          Menu
        </button>
        <Link href="/" className="font-serif text-2xl tracking-[0.12em] text-[#e8d5b5]">
          Velvet & Vow
        </Link>
        <nav className="hidden items-center gap-6 text-xs tracking-[0.18em] uppercase text-[#f6efe6]/80 md:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-[#e8d5b5]">
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          onClick={() => setBagOpen(true)}
          className="rounded-full border border-[#c6a46a]/50 px-4 py-2 text-xs tracking-[0.18em] uppercase text-[#e8d5b5]"
        >
          Bag ({count})
        </button>
      </div>
      {open ? (
        <nav className="grid gap-3 border-t border-white/10 px-4 py-4 text-sm tracking-[0.16em] uppercase md:hidden">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
