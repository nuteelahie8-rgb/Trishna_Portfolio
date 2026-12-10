"use client";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["Education", "#education"], ["Achievements", "#achievements"], ["Contact", "#contact"]];
export default function Header({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const parts = name.split(" ");
  const monogram = parts[0][0] + parts[parts.length - 1][0];
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" aria-label="Back to top" className="font-display text-xl tracking-wide">{monogram}<span className="text-accent">.</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm text-muted lg:flex">
          {nav.map(([l, h]) => <a key={h} href={h} className="transition hover:text-fg">{l}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button className="grid h-9 w-9 place-items-center rounded-full border border-line lg:hidden" aria-expanded={open}
            aria-controls="mobile-nav" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            <span aria-hidden>{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="container-x flex flex-col gap-1 pb-4 lg:hidden">
          {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="rounded-lg px-2 py-2 text-sm text-muted hover:bg-card hover:text-fg">{l}</a>)}
        </nav>
      )}
    </header>
  );
}
