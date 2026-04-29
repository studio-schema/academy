import Link from "next/link";

const groups = [
  {
    title: "Learn",
    links: [
      { label: "Curriculum", href: "/curriculum" },
      { label: "Pricing", href: "/pricing" },
      { label: "Manifesto", href: "/manifesto" },
      { label: "Login", href: "/login" },
    ],
  },
  {
    title: "Series",
    links: [
      { label: "Public feed", href: "/series" },
      { label: "Frameworks", href: "/series?type=framework" },
      { label: "Case studies", href: "/series?type=case-study" },
    ],
  },
  {
    title: "Creators",
    links: [
      { label: "Marketplace", href: "/marketplace" },
      { label: "Submit creator", href: "/marketplace/submit" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Studio Schema", href: "https://studioschema.studio" },
      { label: "Hire us", href: "https://studioschema.studio/contact" },
      { label: "Twitter", href: "https://x.com" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-charcoal/[0.08] bg-cream">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          <div>
            <p
              className="font-display text-4xl"
              style={{ letterSpacing: "-0.04em" }}
            >
              Studio Schema
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-charcoal/45">
              Academy
            </p>
            <p className="mt-6 max-w-[40ch] text-sm text-charcoal/65">
              An online school for the studio era of software. Built and taught
              by a working studio.
            </p>
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-charcoal/45">
                {g.title}
              </p>
              <ul className="space-y-2 text-sm text-charcoal/75">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="hover:text-charcoal">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-charcoal/[0.08] pt-8 text-[11px] uppercase tracking-[0.18em] text-charcoal/45 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Studio Schema</span>
          <span>Built with Claude. Designed in studio.</span>
        </div>
      </div>
    </footer>
  );
}
