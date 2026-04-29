import Link from "next/link";
import { Award, Lock, Download, Share2 } from "lucide-react";
import { curriculum } from "@/content/curriculum";
import { cn } from "@/lib/utils";

export const metadata = { title: "Certificates" };

// Sample state — comes from the `certificates` + `progress` tables once wired.
const completionByCourse: Record<string, number> = {
  "claude-code": 32,
  design: 18,
  "studio-os": 12,
};

export default function CertificatesPage() {
  return (
    <div className="mx-auto max-w-[1240px]">
      <p className="text-[11px] uppercase tracking-[0.18em] text-charcoal/45">
        Certificates
      </p>
      <h1 className="font-display mt-1 text-4xl leading-[1.0] tracking-[-0.02em] sm:text-5xl">
        Earn. Verify. Share.
      </h1>
      <p className="mt-3 max-w-[60ch] text-base text-charcoal/65">
        Finish a track, claim a hashed, public, share-friendly certificate.
        We don&apos;t inflate them — they only issue at 100% module completion.
      </p>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {curriculum.map((track) => {
          const pct = completionByCourse[track.slug] ?? 0;
          const totalLessons = track.modules.reduce(
            (s, m) => s + m.lessons.length,
            0
          );
          const earned = pct === 100;
          return (
            <article
              key={track.slug}
              className={cn(
                "group relative flex flex-col overflow-hidden rounded-2xl border p-6 transition-all",
                earned
                  ? "border-brand bg-card hover:-translate-y-0.5"
                  : "border-charcoal/[0.08] bg-card"
              )}
            >
              {earned && (
                <div
                  aria-hidden
                  className="absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-20 blur-3xl"
                  style={{ background: track.hue }}
                />
              )}

              <div className="relative">
                <div className="mb-4 flex items-center justify-between">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full"
                    style={{ background: track.hue }}
                  >
                    {earned ? (
                      <Award className="h-5 w-5 text-charcoal" />
                    ) : (
                      <Lock className="h-4 w-4 text-charcoal/55" />
                    )}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-charcoal/45">
                    Track {track.index}
                  </span>
                </div>

                <h2 className="font-display text-xl leading-tight tracking-[-0.01em]">
                  {track.title}
                </h2>

                <div className="mt-5">
                  <div className="mb-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-charcoal/45">
                    <span>Progress</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-charcoal/[0.06]">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        earned ? "bg-brand" : "bg-charcoal/35"
                      )}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-2 text-[10px] uppercase tracking-[0.14em] text-charcoal/45">
                    {Math.round((pct / 100) * totalLessons)} / {totalLessons} lessons
                  </div>
                </div>

                <div className="mt-7 flex items-center gap-2">
                  {earned ? (
                    <>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-3.5 py-2 text-[10px] uppercase tracking-[0.14em] text-cream hover:bg-brand"
                      >
                        <Download className="h-3 w-3" /> Download
                      </button>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/15 px-3.5 py-2 text-[10px] uppercase tracking-[0.14em] text-charcoal/75 hover:border-charcoal/40"
                      >
                        <Share2 className="h-3 w-3" /> Share
                      </button>
                    </>
                  ) : (
                    <Link
                      href={`/learn/${track.slug}`}
                      className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-charcoal/65 hover:text-charcoal"
                    >
                      Continue track →
                    </Link>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-12 rounded-2xl border border-charcoal/[0.08] bg-card p-6">
        <h2 className="font-display text-2xl tracking-[-0.01em]">
          What a certificate actually is
        </h2>
        <p className="mt-2 max-w-[60ch] text-sm text-charcoal/70">
          A unique hashed URL pointing at the issued artifact, signed by Studio
          Schema. Includes your name, the track, the modules covered, and the
          date. Every certificate has a public verification page so the
          recipient can prove it&apos;s real with one link.
        </p>
      </div>
    </div>
  );
}
