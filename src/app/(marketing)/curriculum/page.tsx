import Link from "next/link";
import { ArrowUpRight, Lock, Play } from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { curriculum } from "@/content/curriculum";

export const metadata = {
  title: "Curriculum",
  description:
    "Three tracks. One operating system. The full curriculum of Studio Schema Academy — Claude Code, Designing with Claude, and the Studio Operating System.",
};

export default function CurriculumPage() {
  const totals = curriculum.reduce(
    (acc, t) => {
      const lessons = t.modules.reduce((sum, m) => sum + m.lessons.length, 0);
      const minutes = t.modules.reduce(
        (sum, m) =>
          sum + m.lessons.reduce((s, l) => s + (l.durationMin ?? 0), 0),
        0
      );
      acc.lessons += lessons;
      acc.minutes += minutes;
      acc.modules += t.modules.length;
      return acc;
    },
    { modules: 0, lessons: 0, minutes: 0 }
  );

  return (
    <>
      <SiteHeader />
      <main>
        {/* Page intro */}
        <section className="mx-auto max-w-[1400px] px-5 pb-12 pt-16 sm:px-8 sm:pt-24">
          <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-charcoal/45">
            The Curriculum
          </p>
          <h1 className="font-display max-w-[18ch] text-[clamp(3rem,7vw,7rem)] leading-[0.95] tracking-[var(--display-tracking,-0.02em)]">
            Three tracks.{" "}
            <span className="font-accent italic">One operating system.</span>
          </h1>
          <p className="mt-7 max-w-[58ch] text-base text-charcoal/70 sm:text-lg">
            Every module ships with a video, an MDX transcript, copy-paste
            prompts, downloadable settings/hooks, and a quiz. The first module
            of every track is free.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-x-10 gap-y-3 border-t border-charcoal/[0.08] pt-7 text-[11px] uppercase tracking-[0.18em] text-charcoal/50 sm:grid-cols-4">
            <Stat label="Tracks" value={String(curriculum.length)} />
            <Stat label="Modules" value={String(totals.modules)} />
            <Stat label="Lessons" value={String(totals.lessons)} />
            <Stat label="Hours" value={`${Math.round(totals.minutes / 60)}h`} />
          </div>
        </section>

        {/* Tracks */}
        <div className="mx-auto max-w-[1400px] px-5 pb-24 sm:px-8">
          {curriculum.map((track) => (
            <section
              id={track.slug}
              key={track.slug}
              className="relative scroll-mt-32 border-t border-charcoal/[0.08] py-16"
            >
              <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <div className="mb-3 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-charcoal/40">
                    <span className="font-display text-2xl text-charcoal/30">
                      {track.index}
                    </span>
                    <span>Track {track.index}</span>
                  </div>
                  <h2 className="font-display text-4xl leading-[0.98] tracking-[var(--display-tracking,-0.02em)] sm:text-5xl">
                    {track.title}
                  </h2>
                  <p className="mt-4 text-base text-charcoal/65">
                    {track.subtitle}
                  </p>
                </div>
                <div
                  aria-hidden
                  className="hidden h-24 w-24 rounded-full opacity-70 blur-2xl sm:block"
                  style={{ background: track.hue }}
                />
              </div>

              {/* Modules grid */}
              <div className="grid gap-4 lg:grid-cols-2">
                {track.modules.map((mod, idx) => (
                  <article
                    key={mod.slug}
                    className="rounded-2xl border border-charcoal/[0.08] bg-cream p-6"
                  >
                    <div className="mb-4 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-charcoal/40">
                      <span>Module {String(idx + 1).padStart(2, "0")}</span>
                      <span>{mod.lessons.length} lessons</span>
                    </div>
                    <h3 className="font-display text-2xl leading-[1.1] tracking-[-0.02em]">
                      {mod.title}
                    </h3>
                    <p className="mt-2 text-sm text-charcoal/60">
                      {mod.summary}
                    </p>
                    <ul className="mt-5 space-y-px border-t border-charcoal/[0.06] pt-2">
                      {mod.lessons.map((lesson, i) => (
                        <li
                          key={lesson.slug}
                          className="group flex items-center justify-between gap-3 rounded-lg px-1 py-1.5 text-[13px] text-charcoal/80 transition-colors hover:bg-charcoal/[0.03]"
                        >
                          <span className="flex items-center gap-3">
                            <span className="text-[10px] tabular-nums text-charcoal/35">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            {lesson.title}
                          </span>
                          <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em]">
                            {lesson.preview && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2 py-0.5 text-brand-dark">
                                <Play className="h-2.5 w-2.5" fill="currentColor" />
                                Preview
                              </span>
                            )}
                            {!lesson.freeTier && (
                              <Lock className="h-3 w-3 text-charcoal/35" />
                            )}
                            <span className="text-charcoal/40">
                              {lesson.durationMin}m
                            </span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* CTA strip */}
        <section className="bg-charcoal text-cream">
          <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-5 py-20 sm:flex-row sm:items-center sm:px-8">
            <h2 className="font-display max-w-[20ch] text-3xl leading-[1.05] tracking-[-0.02em] sm:text-4xl">
              Free Module 01 of every track. <span className="font-accent italic">No card.</span>
            </h2>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-brand-light"
            >
              Start free <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-2xl text-charcoal">{value}</div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-charcoal/50">
        {label}
      </div>
    </div>
  );
}
