import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Download } from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { seriesPlanned } from "@/content/series";
import { getCarousel } from "@/lib/carousel/slide-data";

export async function generateStaticParams() {
  return seriesPlanned.map((item) => ({ slug: item.slug }));
}

export default async function SeriesDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = seriesPlanned.find((s) => s.slug === slug);
  if (!item) notFound();

  const carousel = getCarousel(slug);
  const total = carousel?.slides.length ?? 6;

  return (
    <>
      <SiteHeader />
      <main>
        <article className="mx-auto max-w-[920px] px-5 pb-32 pt-12 sm:px-8 sm:pt-20">
          <Link
            href="/series"
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-charcoal/55 hover:text-charcoal"
          >
            <ArrowLeft className="h-3 w-3" /> Series
          </Link>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-charcoal/10 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-charcoal/65">
            {item.type.replace("-", " ")}
            <span className="h-1 w-1 rounded-full bg-charcoal/30" />
            <Clock className="h-3 w-3" /> {item.readMin}m read
          </div>

          <h1 className="font-display mt-5 max-w-[20ch] text-[clamp(2.5rem,6vw,5rem)] leading-[1.0] tracking-[var(--display-tracking,-0.02em)]">
            {item.title}
          </h1>

          <p className="mt-6 max-w-[60ch] text-lg text-charcoal/70">
            {item.summary}
          </p>

          {/* Slide reel — live Satori PNGs when a carousel is seeded */}
          <div className="mt-12 flex gap-4 overflow-x-auto pb-4">
            {Array.from({ length: total }).map((_, i) => (
              <div
                key={i}
                className="relative aspect-[4/5] w-[260px] shrink-0 overflow-hidden rounded-2xl border border-charcoal/10 bg-cream"
              >
                {carousel ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`/api/carousel/${slug}/${i}`}
                    alt={`Slide ${i + 1} of ${total}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div
                    className="h-full w-full"
                    style={{
                      background: `linear-gradient(135deg, ${item.hue} 0%, oklch(0.96 0.01 155) 100%)`,
                    }}
                  >
                    <div className="absolute inset-x-5 top-5 text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
                      Slide {i + 1} / {total}
                    </div>
                    <div className="absolute inset-x-5 bottom-5">
                      <p className="font-display text-xl leading-tight tracking-[-0.02em] text-charcoal">
                        {i === 0
                          ? item.title
                          : i === total - 1
                            ? "Read more →"
                            : `Point ${i}`}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {carousel && (
              <a
                href={`/api/carousel/${slug}/0`}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-cream hover:bg-brand"
              >
                <Download className="h-3 w-3" /> Open cover PNG
              </a>
            )}
            <span className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-charcoal/40">
              MP4 reel (9:16) — Phase D
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-charcoal/40">
              Lottie JSON — Phase D
            </span>
          </div>

          <div className="mt-16 hairline pt-8 text-sm text-charcoal/60">
            {carousel ? (
              <p>
                Live Satori PNGs at{" "}
                <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 font-mono text-[12px]">
                  /api/carousel/{slug}/[0..{total - 1}]
                </code>
                . Author content in{" "}
                <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 font-mono text-[12px]">
                  src/lib/carousel/slide-data.ts
                </code>
                ; Remotion + Lottie pipelines layer on top of this in Phase D.
              </p>
            ) : (
              <p>
                Placeholder reel. Add this slug to{" "}
                <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 font-mono text-[12px]">
                  src/lib/carousel/slide-data.ts
                </code>{" "}
                and the live PNGs render automatically. Two carousels are
                seeded already: <code className="font-mono">dev-new-dev-done</code> and{" "}
                <code className="font-mono">5-prompts-that-change-how-you-ship</code>.
              </p>
            )}
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
