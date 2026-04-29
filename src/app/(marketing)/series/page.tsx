import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { seriesPlanned } from "@/content/series";

export const metadata = {
  title: "Series",
  description:
    "What we're designing. Frameworks, case studies, and tear-downs from real studio work — packaged into carousels.",
};

const typeLabel: Record<string, string> = {
  "case-study": "Case study",
  framework: "Framework",
  "anti-pattern": "Anti-pattern",
  "deep-dive": "Deep dive",
  workflow: "Workflow",
  ranking: "Ranking",
};

export default function SeriesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-[1400px] px-5 pb-12 pt-16 sm:px-8 sm:pt-24">
          <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-charcoal/45">
            The Series
          </p>
          <h1 className="font-display max-w-[18ch] text-[clamp(3rem,7vw,7rem)] leading-[0.95] tracking-[var(--display-tracking,-0.02em)]">
            What we&apos;re <span className="font-accent italic">designing.</span>
          </h1>
          <p className="mt-7 max-w-[58ch] text-base text-charcoal/70 sm:text-lg">
            Real studio work, packaged. Each piece exports as a carousel, an
            MP4 reel, and a Lottie playback embed. Public feed, no paywall.
          </p>
        </section>

        <section className="mx-auto max-w-[1400px] px-5 pb-32 sm:px-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {seriesPlanned.map((item) => (
              <Link
                href={`/series/${item.slug}`}
                key={item.slug}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-charcoal/[0.08] bg-cream transition-all hover:-translate-y-0.5 hover:border-charcoal/20"
              >
                <div
                  className="relative aspect-[4/5] w-full"
                  style={{
                    background: `linear-gradient(135deg, ${item.hue} 0%, oklch(0.96 0.01 155) 100%)`,
                  }}
                  aria-hidden
                >
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-cream/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-charcoal/65 backdrop-blur">
                    {typeLabel[item.type]}
                  </div>
                  <div className="absolute inset-x-5 bottom-5">
                    <h2 className="font-display text-2xl leading-[1.1] tracking-[-0.02em] text-charcoal">
                      {item.title}
                    </h2>
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <p className="line-clamp-3 text-[13px] leading-relaxed text-charcoal/70">
                    {item.summary}
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-charcoal/[0.06] pt-3 text-[10px] uppercase tracking-[0.18em] text-charcoal/50">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3 w-3" /> {item.readMin}m read
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-charcoal/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-charcoal" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
