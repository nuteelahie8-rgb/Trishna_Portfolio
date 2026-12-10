"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import type { TimelineItem } from "@/lib/content";

export default function Timeline({ items }: { items: TimelineItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 110, damping: 30 });
  return (
    <div ref={ref} className="relative">
      <div aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line" />
      <motion.div aria-hidden style={{ scaleY, transformOrigin: "top" }} className="absolute bottom-2 left-[7px] top-2 w-px bg-accent" />
      <ol className="space-y-8">
        {items.map((i) => (
          <li key={i.title} className="group relative pl-10">
            <span aria-hidden className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-accent bg-bg transition group-hover:bg-accent" />
            <p className="text-xs font-semibold uppercase tracking-wider text-accent2">{i.period}</p>
            <h3 className="mt-1 text-lg font-medium">{i.title}</h3>
            <p className="text-sm text-muted">{i.org}{i.place ? ` · ${i.place}` : ""}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
