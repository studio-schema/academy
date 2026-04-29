import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";

export const metadata = {
  title: "Manifesto",
  description:
    "What Studio Schema Academy believes about software, taste, and how studios survive the agent era.",
};

const beliefs = [
  {
    n: "I",
    title: "Co-working > prompting.",
    body: "Prompts are an interface. Co-working is a relationship. The best builders we know talk to Claude like a teammate — they ask, they push back, they refine, they ship together. That's the whole game.",
  },
  {
    n: "II",
    title: "Plan mode is a peer review.",
    body: "Most generic AI output happens because nobody slowed down to think before generating. Plan mode is where you get a second mind on a problem before it costs you. Use it like a senior engineer would.",
  },
  {
    n: "III",
    title: "Read before you write.",
    body: "Every confident edit starts with a careful read. Tools like Read, Glob, and Explore exist for a reason: small context cost up front saves enormous rework later.",
  },
  {
    n: "IV",
    title: "Memory beats context.",
    body: "Context is short-term. Memory is durable. Skills, plan files, CLAUDE.md, MEMORY.md — these are the substrate that turns one-shot output into a system you can trust on day 90.",
  },
  {
    n: "V",
    title: "Hooks are the shape of taste.",
    body: "If you do something twice in a session, you should hook it. If you do something twice in a project, you should skill it. Taste isn't a vibe — it's the structures you wrote so that the bad version becomes physically harder than the good one.",
  },
  {
    n: "VI",
    title: "Worktrees > branches.",
    body: "Parallel workspaces are the difference between exploring three ideas in an afternoon and exploring one in a week. The dev / dev-new / dev-done loop isn't a productivity hack. It's how a studio runs.",
  },
  {
    n: "VII",
    title: "Ship the boring path.",
    body: "Novel architecture is rarely the answer. Boring architecture, polished, beats clever architecture, half-finished, every time. The clever ideas live in your taste — not your stack.",
  },
  {
    n: "VIII",
    title: "Anti-generic is a discipline.",
    body: "AI design defaults toward the safe, the centered, the gradient. Studio design fights for typography, contrast, hierarchy, and rhythm. The fight is the work.",
  },
  {
    n: "IX",
    title: "The tool is taught, not magical.",
    body: "There's no secret prompt. There's a system. We teach the system, in public, with our real work — and we name our influences along the way.",
  },
];

export default function ManifestoPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-[1100px] px-5 pb-12 pt-16 sm:px-8 sm:pt-24">
          <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-charcoal/45">
            Manifesto
          </p>
          <h1 className="font-display max-w-[18ch] text-[clamp(3rem,7vw,7rem)] leading-[0.95] tracking-[var(--display-tracking,-0.02em)]">
            What we <span className="font-accent italic">believe.</span>
          </h1>
          <p className="mt-7 max-w-[58ch] text-base text-charcoal/70 sm:text-lg">
            Studio Schema Academy is built around a small set of beliefs about
            software, taste, and the studio era. They're not slogans. They show
            up in every lesson.
          </p>
        </section>

        <section className="mx-auto max-w-[1100px] px-5 pb-32 sm:px-8">
          <ol className="space-y-12">
            {beliefs.map((b) => (
              <li key={b.n} className="grid gap-4 border-t border-charcoal/[0.08] pt-10 sm:grid-cols-[80px_1fr]">
                <div className="font-display text-4xl text-charcoal/30">
                  {b.n}
                </div>
                <div>
                  <h2 className="font-display text-3xl leading-[1.1] tracking-[var(--display-tracking,-0.02em)] sm:text-4xl">
                    {b.title}
                  </h2>
                  <p className="mt-3 max-w-[58ch] text-base text-charcoal/70">
                    {b.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
