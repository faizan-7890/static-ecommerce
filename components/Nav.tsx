"use client";

import Link from "next/link";
import { useCart } from "./CartContext";

const links = [
  { href: "/catalog?category=vinyl", label: "Vinyl" },
  { href: "/catalog?category=audio", label: "Turntables & Audio" },
  { href: "/catalog?category=accessories", label: "Accessories" },
];

export default function Nav() {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-tight text-ink">
            Static House
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-widest text-ink-soft sm:inline">
            Est. catalog SH-001
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-sans text-sm text-ink-soft transition-colors hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/cart"
          className="group flex items-center gap-2 font-mono text-sm text-ink"
        >
          <span className="border-b border-ink/0 group-hover:border-ink/60">
            Crate
          </span>
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-vermillion px-1 text-[11px] text-paper">
            {count}
          </span>
        </Link>
      </div>
    </header>
  );
}
