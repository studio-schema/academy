import Link from "next/link";
import { ArrowUpRight, Play, Flame } from "lucide-react";
import { curriculum } from "@/content/curriculum";

export const metadata = { title: "Dashboard" };

export default function DashboardPage() {
  const flagship = curriculum[0];
  const continueLesson = flagship.modules[1].lessons[2];

  return (
    <div className="mx-auto max-w-[1240px]">
      <header className="mb-10">
        <p className="text-[11px] uppercase tracking-[0.18em] text-charcoal/45">
          Dashboard
        </p>
        <h1 className="font-display mt-1 text-4xl leading-[1.0] tracking-[var(--display-tracking,-0.01em)] sm:text-5xl">
          Welcome back.
        </h1>
      </header>

      {/* Continue learning */}
      <section className="mb-8 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Link
          href={`/learn/${flagship.slug}/${flagship.modules[1].slug}/${continueLesson.slug}`}
          className="group relative overflow-hidden rounded-2xl border border-charcoal/[0.08] bg-card p-7 transition-colors hover:border-charcoal/20"
        >
          <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-brand">
            Continue learning
          </p>
          <h2 className="font-display text-3xl leading-[1.05] tracking-[-0.02em] sm:text-4xl">
            {continueLesson.title}
          </h2>
          <p className="mt-3 text-sm text-charcoal/65">
            {flagship.title} · Module 02 · {flagship.modules[1].title}
          </p>
          <div className="mt-7 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-cream transition-colors group-hover:bg-brand">
              <Play className="h-3.5 w-3.5" fill="currentColor" /> Resume
            </span>
            <ArrowUpRight className="h-5 w-5 text-charcoal/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-charcoal" />
          </div>
        </Link>

        <div className="rounded-2xl border border-charcoal/[0.08] bg-card p-7">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-charcoal/45">
            <Flame className="h-3 w-3" />
            Streak
          </div>
          <p className="font-display mt-3 text-5xl tracking-[-0.02em]">
            7<span className="text-charcoal/35">d</span>
          </p>
          <p className="mt-1 text-sm text-charcoal/55">
            Best in cohort: 18 days. Keep going.
          </p>
          <div className="mt-5 grid grid-cols-7 gap-1.5">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="h-7 rounded-md"
                style={{
                  background:
                    "oklch(0.55 0.08 155 / " + (0.25 + i * 0.1) + ")",
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Track progress */}
      <section className="mb-10">
        <h2 className="mb-4 text-[10px] uppercase tracking-[0.22em] text-charcoal/45">
          Your tracks
        </h2>
        <div className="grid gap-3 lg:grid-cols-3">
          {curriculum.map((t, i) => {
            const totalLessons = t.modules.reduce(
              (sum, m) => sum + m.lessons.length,
              0
            );
            const completed = i === 0 ? 18 : i === 1 ? 4 : 1;
            const pct = Math.round((completed / totalLessons) * 100);
            return (
              <Link
                key={t.slug}
                href={`/learn/${t.slug}`}
                className="group rounded-2xl border border-charcoal/[0.08] bg-card p-5 transition-colors hover:border-charcoal/20"
              >
                <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-charcoal/45">
                  <span>Track {t.index}</span>
                  <span>{completed} / {totalLessons}</span>
                </div>
                <h3 className="font-display text-xl leading-tight tracking-[-0.01em]">
                  {t.title}
                </h3>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-charcoal/[0.06]">
                  <div
                    className="h-full rounded-full bg-brand transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="mt-2 text-[10px] uppercase tracking-[0.16em] text-charcoal/45">
                  {pct}% complete
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Up next */}
      <section>
        <h2 className="mb-4 text-[10px] uppercase tracking-[0.22em] text-charcoal/45">
          Up next
        </h2>
        <ul className="overflow-hidden rounded-2xl border border-charcoal/[0.08] bg-card">
          {flagship.modules[1].lessons.slice(2, 7).map((lesson, idx) => (
            <li
              key={lesson.slug}
              className="flex items-center justify-between gap-4 border-b border-charcoal/[0.05] px-5 py-3.5 last:border-b-0 hover:bg-charcoal/[0.02]"
            >
              <div className="flex items-center gap-4">
                <span className="text-[10px] tabular-nums text-charcoal/40">
                  {String(idx + 3).padStart(2, "0")}
                </span>
                <span className="text-sm">{lesson.title}</span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.14em] text-charcoal/45">
                {lesson.durationMin}m
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
