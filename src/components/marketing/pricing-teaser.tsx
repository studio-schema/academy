"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Tier {
  name: string;
  price: string;
  cadence?: string;
  description: string;
  features: string[];
  cta: string;
  href: string;
  highlight?: boolean;
}

const tiers: Tier[] = [
  {
    name: "Free",
    price: "$0",
    description: "Module 1 of every track, the marketplace, and the public series feed.",
    features: [
      "Track 01 · Module 1 (Foundations)",
      "Track 02 · Module 1 (Tokens)",
      "Track 03 · Module 1 (Stack)",
      "Creator marketplace — full access",
      "Public series feed",
      "Community Discord",
    ],
    cta: "Start free",
    href: "/signup",
  },
  {
    name: "Premium",
    price: "$39",
    cadence: "/mo",
    description: "Everything. Three full tracks, prompt vault, certificates, lifetime access to drops.",
    features: [
      "All 80+ lessons",
      "200+ prompt vault",
      "Settings.json + hook recipes",
      "Live build walkthroughs",
      "Bookmarkable video, MDX notes",
      "Course completion certificates",
      "Early access to new modules",
    ],
    cta: "Go Premium",
    href: "/signup?plan=premium",
    highlight: true,
  },
];

export function PricingTeaser() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
      <div className="mb-14 max-w-2xl">
        <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-charcoal/45">
          Pricing
        </p>
        <h2 className="font-display text-5xl leading-[0.95] tracking-[var(--display-tracking,-0.02em)] sm:text-6xl">
          Free forever. <span className="font-accent italic">Premium when ready.</span>
        </h2>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {tiers.map((tier, i) => (
          <motion.div
            key={tier.name}
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "relative overflow-hidden rounded-2xl border p-8",
              tier.highlight
                ? "border-charcoal bg-charcoal text-cream"
                : "border-charcoal/10 bg-cream text-charcoal"
            )}
          >
            {tier.highlight && (
              <div
                aria-hidden
                className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-30 blur-3xl"
                style={{ background: "oklch(0.78 0.18 145)" }}
              />
            )}
            <div className="relative">
              <div className="mb-5 flex items-center justify-between">
                <span
                  className={cn(
                    "text-[11px] uppercase tracking-[0.18em]",
                    tier.highlight ? "text-cream/60" : "text-charcoal/45"
                  )}
                >
                  {tier.name}
                </span>
                {tier.highlight && (
                  <span className="rounded-full bg-cream/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-cream">
                    Recommended
                  </span>
                )}
              </div>

              <div className="font-display flex items-baseline gap-1 text-6xl tracking-[-0.02em]">
                {tier.price}
                {tier.cadence && (
                  <span
                    className={cn(
                      "text-base font-normal",
                      tier.highlight ? "text-cream/60" : "text-charcoal/55"
                    )}
                  >
                    {tier.cadence}
                  </span>
                )}
              </div>

              <p
                className={cn(
                  "mt-3 max-w-[40ch] text-sm",
                  tier.highlight ? "text-cream/70" : "text-charcoal/65"
                )}
              >
                {tier.description}
              </p>

              <ul className="mt-7 space-y-2.5 text-sm">
                {tier.features.map((f) => (
                  <li
                    key={f}
                    className={cn(
                      "flex items-start gap-2.5",
                      tier.highlight ? "text-cream/85" : "text-charcoal/80"
                    )}
                  >
                    <Check
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        tier.highlight ? "text-brand-light" : "text-brand"
                      )}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={tier.href}
                className={cn(
                  "mt-8 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm uppercase tracking-[0.14em] transition-colors",
                  tier.highlight
                    ? "bg-cream text-charcoal hover:bg-brand-light"
                    : "border border-charcoal/15 hover:border-charcoal/40"
                )}
              >
                {tier.cta}
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
