import Link from "next/link";
import { ArrowUpRight, Star, Play, MessageSquare, BookOpen } from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { creators } from "@/content/creators";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Creator Marketplace",
  description:
    "Curated, free educators teaching Claude Code, agentic dev, and design. Hand-picked. Tagged by skill.",
};

const featured = creators.filter((c) => c.featured);
const everyone = creators;

const platformIcon = {
  youtube: Play,
  twitter: MessageSquare,
  blog: BookOpen,
} as const;

export default function MarketplacePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-[1400px] px-5 pb-12 pt-16 sm:px-8 sm:pt-24">
          <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-charcoal/45">
            Creator Marketplace
          </p>
          <h1 className="font-display max-w-[18ch] text-[clamp(3rem,7vw,7rem)] leading-[0.95] tracking-[var(--display-tracking,-0.02em)]">
            Free educators, <span className="font-accent italic">curated.</span>
          </h1>
          <p className="mt-7 max-w-[58ch] text-base text-charcoal/70 sm:text-lg">
            Every creator here teaches something we couldn&apos;t teach better.
            Hand-picked, organized by skill. We&apos;ll add affiliate revenue
            later — for now this is just the list we&apos;d send a friend.
          </p>
        </section>

        {/* Featured */}
        {featured.length > 0 && (
          <section className="mx-auto max-w-[1400px] px-5 pb-12 sm:px-8">
            <p className="mb-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-brand-dark">
              <Star className="h-3 w-3" fill="currentColor" />
              Featured this month
            </p>
            <div className="grid gap-4 lg:grid-cols-3">
              {featured.map((c) => (
                <Card key={c.handle} c={c} highlight />
              ))}
            </div>
          </section>
        )}

        {/* Full list */}
        <section className="mx-auto max-w-[1400px] px-5 pb-32 sm:px-8">
          <div className="mb-6 flex items-end justify-between">
            <p className="text-[10px] uppercase tracking-[0.22em] text-charcoal/45">
              All creators · {everyone.length}
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {everyone.map((c) => (
              <Card key={c.handle} c={c} />
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function Card({
  c,
  highlight = false,
}: {
  c: (typeof creators)[number];
  highlight?: boolean;
}) {
  const Icon = platformIcon[c.platform];
  return (
    <Link
      href={c.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex flex-col gap-3 rounded-2xl border p-5 transition-all",
        highlight
          ? "border-charcoal/15 bg-cream hover:-translate-y-0.5 hover:border-charcoal/40"
          : "border-charcoal/[0.08] bg-cream hover:border-charcoal/20"
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2 text-charcoal/55">
          <Icon className="h-3.5 w-3.5" />
          <span className="text-[10px] uppercase tracking-[0.18em]">
            {c.topic} · {c.level}
          </span>
        </div>
        <ArrowUpRight className="h-4 w-4 text-charcoal/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-charcoal" />
      </div>
      <div>
        <p className="font-display text-xl leading-tight tracking-[-0.01em]">
          {c.name}
        </p>
        <p className="mt-0.5 text-xs text-charcoal/45">{c.handle}</p>
      </div>
      <p className="line-clamp-3 text-[13px] leading-relaxed text-charcoal/70">
        {c.bio}
      </p>
    </Link>
  );
}
