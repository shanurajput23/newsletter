"use client";

import { useState } from "react";
import { Menu, Search, X } from "lucide-react";

const nav = [
  { href: "/journey", label: "Journey" },
  { href: "/achievements", label: "Achievements" },
  { href: "/schemes", label: "Schemes" },
  { href: "/projects", label: "Projects" },
  { href: "/map", label: "Map" },
  { href: "/methodology", label: "Methodology" },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="max-w-content mx-auto flex items-center justify-between gap-4 px-4 py-3.5 md:px-6">
        <a href="/" className="font-display text-lg text-ink tracking-tight">
          India <span className="text-saffron">2014→Present</span>
        </a>

        <nav className="hidden md:flex items-center gap-5">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="/search" className="page-btn page-btn-secondary px-3 py-2">
            <Search size={13} />
            Search
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-line bg-paper px-4 py-3 grid gap-1">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate hover:bg-accent-soft hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
