"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useTheme } from "@/components/theme/theme-provider";

export function Hero() {
  const { preset } = useTheme();
  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
  };
  const item = {
    hidden: { y: 18, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="relative overflow-hidden">
      {/* ambient gradient wash */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[120%]"
        style={{
          background:
            "radial-gradient(60% 60% at 20% 10%, oklch(0.85 0.04 155 / 0.6) 0%, transparent 60%), radial-gradient(40% 40% at 80% 30%, oklch(0.90 0.02 80 / 0.5) 0%, transparent 60%)",
        }}
      />

      <motion.div
        initial="hidden"
        animate="show"
        variants={stagger}
        className="mx-auto max-w-[1400px] px-5 pb-24 pt-16 sm:px-8 sm:pt-24 lg:pt-32"
      >
        <motion.div
          variants={item}
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-charcoal/10 bg-cream/70 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] text-charcoal/60 backdrop-blur"
        >
          <Sparkles className="h-3 w-3" />
          New · Cohort 01 enrolling
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display max-w-[18ch] text-[clamp(3.5rem,9vw,9rem)] leading-[0.92] tracking-[var(--display-tracking,-0.02em)]"
        >
          Co-working with{" "}
          <span className="font-accent italic" style={{ fontStyle: "italic" }}>
            Claude.
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-7 max-w-[58ch] text-base text-charcoal/70 sm:text-lg"
        >
          An online school for the studio era of software. Learn the system —
          setup, plans, agents, MCPs, hooks, skills, and the shipping rhythm —
          taught by a working studio that builds with Claude every day.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
          <Link
            href="/signup"
            className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm uppercase tracking-[0.14em] text-cream transition-all hover:bg-brand"
          >
            Enroll free
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="/curriculum"
            className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-6 py-3.5 text-sm uppercase tracking-[0.14em] text-charcoal/80 transition-colors hover:border-charcoal/40 hover:text-charcoal"
          >
            See the curriculum
          </Link>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-16 grid grid-cols-2 gap-x-8 gap-y-3 border-t border-charcoal/[0.08] pt-8 text-[11px] uppercase tracking-[0.18em] text-charcoal/50 sm:grid-cols-4 sm:gap-x-10"
        >
          <div>
            <div className="text-charcoal">3 Tracks</div>
            <div>Claude Code · Design · Studio OS</div>
          </div>
          <div>
            <div className="text-charcoal">80+ Lessons</div>
            <div>video · MDX · interactive</div>
          </div>
          <div>
            <div className="text-charcoal">200+ Prompts</div>
            <div>copy-paste vault</div>
          </div>
          <div>
            <div className="text-charcoal">{preset.label}</div>
            <div>Theme — switchable</div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
