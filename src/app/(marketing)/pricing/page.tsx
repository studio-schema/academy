import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { PricingTeaser } from "@/components/marketing/pricing-teaser";

export const metadata = {
  title: "Pricing",
  description:
    "Free signup unlocks Module 1 of every track. Premium ($39/mo) unlocks all 80+ lessons, the prompt vault, certificates, and lifetime access to drops.",
};

const faq = [
  {
    q: "What's included in Free?",
    a: "Module 1 of every track (Foundations, Tokens, The Stack), the full creator marketplace, the public Series feed, and Discord access. No card required, ever.",
  },
  {
    q: "Can I cancel Premium anytime?",
    a: "Yes. Cancel from your dashboard. No prorating tricks, no email-only cancellation. You keep access through the end of your billing period.",
  },
  {
    q: "Is there a team plan?",
    a: "Coming soon. If you want to enroll a team of 3+, email us and we'll get you a custom invoice while the official plan ships.",
  },
  {
    q: "Will the curriculum keep growing?",
    a: "Yes. Every track gets new modules, recipes, and case studies on a rolling basis. Premium = lifetime access to drops while you're subscribed.",
  },
  {
    q: "Do I get a certificate?",
    a: "Premium includes a verified certificate per track on completion — share-friendly, hashed, public URL.",
  },
  {
    q: "Refunds?",
    a: "First 14 days, no questions. Email us, we'll process it the same day.",
  },
];

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PricingTeaser />

        <section className="mx-auto max-w-[1400px] px-5 pb-32 sm:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-charcoal/45">
              FAQ
            </p>
            <h2 className="font-display text-4xl leading-[1.0] tracking-[var(--display-tracking,-0.02em)] sm:text-5xl">
              Honest answers <span className="font-accent italic">to honest questions.</span>
            </h2>
          </div>
          <dl className="grid gap-3 lg:grid-cols-2">
            {faq.map(({ q, a }) => (
              <div
                key={q}
                className="rounded-2xl border border-charcoal/[0.08] bg-cream p-6"
              >
                <dt className="font-display text-lg leading-tight tracking-[-0.01em]">
                  {q}
                </dt>
                <dd className="mt-2 text-sm text-charcoal/70">{a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
