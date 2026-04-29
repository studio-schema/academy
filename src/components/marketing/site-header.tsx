"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { TypeSwitcher } from "@/components/theme/type-switcher";

export function SiteHeader() {
  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-30 border-b border-charcoal/[0.06] bg-cream/70 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span
            className="font-display text-2xl"
            style={{ letterSpacing: "-0.04em" }}
          >
            Studio Schema
          </span>
          <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-charcoal/40 sm:block">
            Academy
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-charcoal/70 md:flex">
          <Link href="/curriculum" className="hover:text-charcoal">Curriculum</Link>
          <Link href="/series" className="hover:text-charcoal">Series</Link>
          <Link href="/marketplace" className="hover:text-charcoal">Creators</Link>
          <Link href="/manifesto" className="hover:text-charcoal">Manifesto</Link>
          <Link href="/pricing" className="hover:text-charcoal">Pricing</Link>
        </nav>

        <div className="flex items-center gap-3">
          <TypeSwitcher />
          <Link
            href="/signup"
            className="hidden items-center rounded-full bg-charcoal px-4 py-2 text-xs uppercase tracking-[0.16em] text-cream transition-colors hover:bg-brand sm:inline-flex"
          >
            Start Free
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
