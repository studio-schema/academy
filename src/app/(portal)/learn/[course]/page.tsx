import Link from "next/link";
import { notFound } from "next/navigation";
import { Play, Lock, Clock } from "lucide-react";
import { curriculum } from "@/content/curriculum";

export async function generateStaticParams() {
  return curriculum.map((t) => ({ course: t.slug }));
}

export default async function CourseHubPage({
  params,
}: {
  params: Promise<{ course: string }>;
}) {
  const { course } = await params;
  const track = curriculum.find((t) => t.slug === course);
  if (!track) notFound();

  const totalMin = track.modules.reduce(
    (s, m) => s + m.lessons.reduce((s2, l) => s2 + (l.durationMin ?? 0), 0),
    0
  );

  return (
    <div className="mx-auto max-w-[1280px]">
      <p className="text-[11px] uppercase tracking-[0.18em] text-charcoal/45">
        Track {track.index}
      </p>
      <h1 className="font-display mt-1 max-w-[20ch] text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.98] tracking-[var(--display-tracking,-0.02em)]">
        {track.title}
      </h1>
      <p className="mt-4 max-w-[60ch] text-base text-charcoal/65">
        {track.subtitle}
      </p>
      <div className="mt-6 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-charcoal/55">
        <Clock className="h-3 w-3" /> {Math.round(totalMin / 60)}h ·{" "}
        {track.modules.length} modules ·{" "}
        {track.modules.reduce((s, m) => s + m.lessons.length, 0)} lessons
      </div>

      <div className="mt-12 space-y-3">
        {track.modules.map((mod, idx) => (
          <details
            key={mod.slug}
            open={idx === 0}
            className="group overflow-hidden rounded-2xl border border-charcoal/[0.08] bg-card"
          >
            <summary className="flex cursor-pointer items-center justify-between px-6 py-5">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-charcoal/45">
                  Module {String(idx + 1).padStart(2, "0")}
                </div>
                <h2 className="font-display mt-1 text-2xl leading-tight tracking-[-0.01em]">
                  {mod.title}
                </h2>
              </div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-charcoal/45">
                {mod.lessons.length}L
              </div>
            </summary>
            <ul className="border-t border-charcoal/[0.06] px-2 py-2">
              {mod.lessons.map((lesson, i) => (
                <li key={lesson.slug}>
                  <Link
                    href={`/learn/${track.slug}/${mod.slug}/${lesson.slug}`}
                    className="flex items-center justify-between gap-3 rounded-lg px-4 py-3 text-sm text-charcoal/85 transition-colors hover:bg-charcoal/[0.04]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-[10px] tabular-nums text-charcoal/40">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <Play className="h-3.5 w-3.5 text-charcoal/40" />
                      {lesson.title}
                    </span>
                    <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em]">
                      {lesson.preview && (
                        <span className="rounded-full bg-brand/10 px-2 py-0.5 text-brand-dark">
                          Preview
                        </span>
                      )}
                      {!lesson.freeTier && (
                        <Lock className="h-3 w-3 text-charcoal/35" />
                      )}
                      <span className="text-charcoal/45">
                        {lesson.durationMin}m
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}
