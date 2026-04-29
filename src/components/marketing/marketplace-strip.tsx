"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";

const seedCreators = [
  { name: "Ray Fernando", handle: "@rayfernando", topic: "Claude Code" },
  { name: "Indy Dev Dan", handle: "@indydevdan", topic: "Agents" },
  { name: "Matthew Berman", handle: "@matthew_berman", topic: "AI Tools" },
  { name: "AI Jason", handle: "@aijasonz", topic: "Agentic Dev" },
  { name: "Builder.io", handle: "@builderio", topic: "Code+Design" },
  { name: "Vercel", handle: "@vercel", topic: "Next.js" },
  { name: "Theo (t3.gg)", handle: "@t3dotgg", topic: "Stack" },
  { name: "Web Dev Simplified", handle: "@webdevsimplified", topic: "Patterns" },
  { name: "Cassidy Williams", handle: "@cassidoo", topic: "DevEx" },
  { name: "Jack Herrington", handle: "@jherr", topic: "React" },
];

export function MarketplaceStrip() {
  return (
    <section className="relative overflow-hidden bg-charcoal text-cream">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-cream/40">
              The Creator Marketplace
            </p>
            <h2 className="font-display max-w-[16ch] text-5xl leading-[0.95] tracking-[var(--display-tracking,-0.02em)] sm:text-6xl">
              Free educators, <span className="font-accent italic">curated.</span>
            </h2>
            <p className="mt-5 max-w-[58ch] text-base text-cream/70">
              Every creator on the marketplace teaches something we couldn&apos;t
              teach better. Free links, hand-picked, organized by skill — so you
              don&apos;t have to dig through YouTube to find the good ones.
            </p>
          </div>
          <Link
            href="/marketplace"
            className="hidden items-center gap-1 text-sm uppercase tracking-[0.16em] text-cream/70 hover:text-cream sm:inline-flex"
          >
            Open marketplace <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {seedCreators.map((c, i) => (
            <motion.div
              key={c.handle}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.04 }}
              className="group flex flex-col gap-3 rounded-xl border border-cream/[0.08] bg-cream/[0.02] p-4 backdrop-blur transition-colors hover:border-cream/20 hover:bg-cream/[0.05]"
            >
              <div className="flex items-center gap-2 text-cream/50">
                <Play className="h-3 w-3" fill="currentColor" />
                <span className="text-[10px] uppercase tracking-[0.16em]">
                  {c.topic}
                </span>
              </div>
              <div>
                <p className="font-display text-lg leading-tight">{c.name}</p>
                <p className="mt-0.5 text-xs text-cream/45">{c.handle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
