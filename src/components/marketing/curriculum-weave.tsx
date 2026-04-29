"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrackCardProps {
  index: string;
  title: string;
  subtitle: string;
  modules: { title: string; lessons: number }[];
  hue: string;
  href?: string;
}

const tracks: TrackCardProps[] = [
  {
    index: "01",
    title: "Co-Working with Claude Code",
    subtitle:
      "The flagship. From install to a shipping rhythm — twelve modules that turn Claude into a teammate.",
    hue: "oklch(0.85 0.06 155)",
    href: "/curriculum#claude-code",
    modules: [
      { title: "Foundations", lessons: 6 },
      { title: "Setup — dev / dev-new / dev-done", lessons: 7 },
      { title: "The Dialogue Layer", lessons: 5 },
      { title: "Tool Surface", lessons: 6 },
      { title: "Memory & Context", lessons: 5 },
      { title: "Skills", lessons: 7 },
      { title: "Subagents & Orchestration", lessons: 6 },
      { title: "MCP Servers", lessons: 8 },
      { title: "Hooks", lessons: 5 },
      { title: "Workflow Systems", lessons: 5 },
      { title: "Live Build", lessons: 8 },
      { title: "Shipping", lessons: 6 },
    ],
  },
  {
    index: "02",
    title: "Designing with Claude",
    subtitle:
      "A taste system. Design tokens, motion, the anti-generic AI ruleset, Figma Code Connect, and live redesign reps.",
    hue: "oklch(0.90 0.04 80)",
    href: "/curriculum#design",
    modules: [
      { title: "Design tokens & system thinking", lessons: 5 },
      { title: "The frontend-design skill", lessons: 4 },
      { title: "Cloning as a learning tool", lessons: 5 },
      { title: "Figma ↔ Code Connect", lessons: 4 },
      { title: "Motion as a deliverable", lessons: 6 },
      { title: "Anti-generic AI design", lessons: 5 },
      { title: "Live redesign", lessons: 6 },
      { title: "Case study reading", lessons: 5 },
    ],
  },
  {
    index: "03",
    title: "Studio Operating System",
    subtitle:
      "How to actually run an agency-grade studio. Stack, SEO, Shopify, client portals, intake-to-retain pipeline.",
    hue: "oklch(0.86 0.05 250)",
    href: "/curriculum#studio-os",
    modules: [
      { title: "The agency stack", lessons: 5 },
      { title: "SEO with studio-schema-seo", lessons: 7 },
      { title: "Shopify + Hydrogen + AI", lessons: 5 },
      { title: "Client portals", lessons: 5 },
      { title: "Intake → Discovery → Build", lessons: 5 },
      { title: "Pricing & positioning", lessons: 4 },
    ],
  },
];

export function CurriculumWeave() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
      <div className="mb-14 flex items-end justify-between gap-6">
        <div>
          <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-charcoal/45">
            The Curriculum
          </p>
          <h2 className="font-display max-w-[14ch] text-5xl leading-[0.95] tracking-[var(--display-tracking,-0.02em)] sm:text-6xl">
            Three tracks. <span className="font-accent italic">One operating system.</span>
          </h2>
        </div>
        <Link
          href="/curriculum"
          className="hidden items-center gap-1 text-sm uppercase tracking-[0.16em] text-charcoal/70 hover:text-charcoal sm:inline-flex"
        >
          See all <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {tracks.map((track, i) => (
          <motion.article
            key={track.index}
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.7,
              delay: i * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={cn(
              "group relative flex flex-col overflow-hidden rounded-2xl border border-charcoal/[0.08] bg-cream p-6 transition-all hover:border-charcoal/20"
            )}
          >
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-32 opacity-60 blur-2xl"
              style={{ background: track.hue }}
            />
            <div className="relative">
              <div className="mb-5 flex items-center justify-between">
                <span className="font-display text-3xl text-charcoal/40">
                  {track.index}
                </span>
                <Link
                  href={track.href ?? "#"}
                  className="rounded-full p-2 text-charcoal/40 transition-colors hover:bg-charcoal hover:text-cream"
                  aria-label={`Open ${track.title}`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <h3 className="font-display max-w-[16ch] text-2xl leading-[1.05] tracking-[-0.02em] sm:text-[28px]">
                {track.title}
              </h3>
              <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-charcoal/65">
                {track.subtitle}
              </p>

              <ul className="mt-6 space-y-px border-t border-charcoal/[0.06] pt-2">
                {track.modules.map((m, idx) => (
                  <li
                    key={m.title}
                    className="flex items-center justify-between gap-3 rounded-lg px-1 py-1.5 text-[13px] text-charcoal/75 transition-colors hover:bg-charcoal/[0.03]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-[10px] tabular-nums text-charcoal/35">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {m.title}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-charcoal/40">
                      {m.lessons}L
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
