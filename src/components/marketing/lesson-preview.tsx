"use client";

import { motion } from "motion/react";
import { Play, BookmarkPlus, FileText, Terminal } from "lucide-react";

export function LessonPreview() {
  return (
    <section className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
      <div className="mb-12 max-w-2xl">
        <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-charcoal/45">
          Inside the player
        </p>
        <h2 className="font-display text-5xl leading-[0.95] tracking-[var(--display-tracking,-0.02em)] sm:text-6xl">
          Every lesson is{" "}
          <span className="font-accent italic">a working chapter.</span>
        </h2>
        <p className="mt-5 text-base text-charcoal/65 sm:text-lg">
          Watch, read, copy the prompt, run it, take notes, ship something. The
          player is built for execution — not for completion percentage.
        </p>
      </div>

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="grid gap-3 lg:grid-cols-[1.4fr_1fr]"
      >
        {/* Player surface */}
        <div className="relative overflow-hidden rounded-2xl border border-charcoal/10 bg-charcoal text-cream">
          <div className="aspect-video bg-gradient-to-br from-charcoal via-charcoal to-charcoal-light">
            <div className="flex h-full items-center justify-center">
              <button
                type="button"
                aria-label="Preview lesson"
                className="group flex h-20 w-20 items-center justify-center rounded-full bg-cream/10 backdrop-blur transition-colors hover:bg-cream/20"
              >
                <Play
                  className="h-7 w-7 translate-x-0.5 text-cream"
                  fill="currentColor"
                />
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-cream/10 px-5 py-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.18em] text-cream/50">
                Module 02 · Setup
              </span>
              <span className="font-display text-cream">
                The dev / dev-new / dev-done loop
              </span>
            </div>
            <div className="font-mono text-[11px] text-cream/60">12:48</div>
          </div>
        </div>

        {/* Sidecar */}
        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-charcoal/10 bg-cream p-5">
            <div className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-charcoal/50">
              <Terminal className="h-3 w-3" />
              Prompt — copy / paste
            </div>
            <pre className="overflow-x-auto rounded-lg bg-charcoal p-4 text-[12px] leading-relaxed text-cream/90">
              <code className="font-mono">
{`/loop 5m  dev-new feature/<name>
↳ open Plan, draft a tight scope
↳ delegate explore × 3 in parallel
↳ ExitPlanMode → execute → dev-done`}
              </code>
            </pre>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="group flex flex-col items-start gap-2 rounded-2xl border border-charcoal/10 bg-cream p-4 text-left transition-colors hover:border-charcoal/30"
            >
              <FileText className="h-4 w-4 text-charcoal/60" />
              <span className="text-sm font-medium text-charcoal">
                Notes
              </span>
              <span className="text-[11px] text-charcoal/55">
                MDX, persisted per-lesson
              </span>
            </button>
            <button
              type="button"
              className="group flex flex-col items-start gap-2 rounded-2xl border border-charcoal/10 bg-cream p-4 text-left transition-colors hover:border-charcoal/30"
            >
              <BookmarkPlus className="h-4 w-4 text-charcoal/60" />
              <span className="text-sm font-medium text-charcoal">
                Bookmark
              </span>
              <span className="text-[11px] text-charcoal/55">
                Drop a pin in any video
              </span>
            </button>
          </div>

          <div className="rounded-2xl border border-charcoal/10 bg-cream p-5">
            <div className="mb-3 text-[10px] uppercase tracking-[0.16em] text-charcoal/50">
              Resources
            </div>
            <ul className="space-y-2 text-sm text-charcoal/80">
              <li className="flex items-center justify-between">
                <span>settings.json — Catppuccin preset</span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-brand">
                  .json
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span>Hook — pre-tool-use guard</span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-brand">
                  .sh
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span>Prompt pack — planning rituals</span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-brand">
                  .md
                </span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
