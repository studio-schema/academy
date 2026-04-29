import Link from "next/link";
import { templates } from "@/lib/carousel/templates";
import { ArrowUpRight, FileImage, Film, Sparkle } from "lucide-react";

export const metadata = { title: "Carousel admin" };

export default function CarouselAdminPage() {
  return (
    <div className="mx-auto max-w-[1280px]">
      <p className="text-[11px] uppercase tracking-[0.18em] text-charcoal/45">
        Admin · Carousels
      </p>
      <h1 className="font-display mt-1 text-4xl leading-[1.0] tracking-[-0.02em] sm:text-5xl">
        The Series engine.
      </h1>
      <p className="mt-3 max-w-[60ch] text-base text-charcoal/65">
        Pick a template, fill the slide outline, render. Every carousel can
        export as PNGs (Satori), MP4 reel (Remotion), and Lottie JSON for
        in-product playback.
      </p>

      <div className="mt-10 grid gap-3 lg:grid-cols-2">
        {templates.map((t) => (
          <article
            key={t.id}
            className="rounded-2xl border border-charcoal/[0.08] bg-card p-5"
          >
            <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-charcoal/45">
              <span>{t.slideCount} slides</span>
              <span className="font-mono text-charcoal/35">{t.id}</span>
            </div>
            <h3 className="font-display text-2xl leading-tight tracking-[-0.01em]">
              {t.name}
            </h3>
            <p className="mt-2 text-sm text-charcoal/65">{t.description}</p>
            <ol className="mt-4 space-y-1 text-[12px] text-charcoal/65">
              {t.outline.map((line, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[10px] tabular-nums text-charcoal/35">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {line}
                </li>
              ))}
            </ol>
            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-3.5 py-2 text-[10px] uppercase tracking-[0.14em] text-cream hover:bg-brand"
              >
                <Sparkle className="h-3 w-3" /> New from template
              </button>
              <Link
                href="/api/og/dev-new-dev-done"
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/15 px-3.5 py-2 text-[10px] uppercase tracking-[0.14em] text-charcoal/75 hover:border-charcoal/40"
              >
                <FileImage className="h-3 w-3" /> Preview PNG
              </Link>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/15 px-3.5 py-2 text-[10px] uppercase tracking-[0.14em] text-charcoal/40">
                <Film className="h-3 w-3" /> MP4 (Remotion · Phase D)
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-charcoal/[0.08] bg-card p-6">
        <h2 className="font-display text-2xl tracking-[-0.01em]">
          Roadmap inside this admin
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-charcoal/70">
          <li>
            <strong>PNG preview</strong> — wired via Satori at{" "}
            <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 font-mono text-[12px]">
              /api/og/[slug]
            </code>
            . Open Preview PNG above to see it.
          </li>
          <li>
            <strong>MP4 export</strong> — Remotion compositions land at{" "}
            <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 font-mono text-[12px]">
              src/lib/carousel/render-mp4.tsx
            </code>{" "}
            (Phase D).
          </li>
          <li>
            <strong>Lottie export</strong> — bodymovin pipeline (Phase D).
          </li>
          <li>
            <strong>Storage</strong> — render outputs to Supabase Storage,
            persist URLs in the{" "}
            <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 font-mono text-[12px]">
              carousels
            </code>{" "}
            table.
          </li>
        </ul>
      </div>
    </div>
  );
}
