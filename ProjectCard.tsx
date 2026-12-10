"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/lib/content";

export default function ProjectCard({ p }: { p: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.article whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="card flex flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-xl">{p.title}</h3>
        {p.placeholder && <span className="chip shrink-0">Placeholder</span>}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">{p.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
        {p.tech.map((t) => <li key={t} className="chip">{t}</li>)}
      </ul>
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="mt-5 self-start text-sm font-medium text-accent hover:underline">
        {open ? "Hide key features" : "Show key features"}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="mt-3 list-disc space-y-1 overflow-hidden pl-5 text-sm text-muted">
            {p.features.map((f) => <li key={f}>{f}</li>)}
          </motion.ul>
        )}
      </AnimatePresence>
      {(p.github || p.demo) && (
        <div className="mt-5 flex gap-4 text-sm">
          {p.github && <a className="hover:text-accent" href={p.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
          {p.demo && <a className="hover:text-accent" href={p.demo} target="_blank" rel="noopener noreferrer">Live demo ↗</a>}
        </div>
      )}
    </motion.article>
  );
}
