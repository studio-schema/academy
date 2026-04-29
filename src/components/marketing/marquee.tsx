"use client";

import { motion } from "motion/react";

const phrases = [
  "Plan mode is a peer review",
  "Read before you write",
  "Memory beats context",
  "Hooks are the shape of taste",
  "Let agents fork",
  "Worktrees > branches",
  "MCP is leverage, not magic",
  "Ship the boring path",
  "Skills are spells you wrote yourself",
];

export function ManifestoMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-charcoal/[0.08] bg-charcoal py-7">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="flex min-w-max gap-12 whitespace-nowrap"
      >
        {[...phrases, ...phrases, ...phrases].map((phrase, i) => (
          <span
            key={i}
            className="font-accent text-2xl italic text-cream/80 sm:text-3xl"
          >
            {phrase}
            <span className="mx-12 text-cream/30">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
