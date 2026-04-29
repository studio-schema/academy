import Link from "next/link";
import { FileText, ArrowUpRight, Search } from "lucide-react";
import { curriculum } from "@/content/curriculum";

export const metadata = { title: "Notes" };

// Sample notes — once Supabase is wired this comes from the `notes` table.
const sampleNotes = [
  {
    courseSlug: "claude-code",
    moduleSlug: "foundations",
    lessonSlug: "welcome",
    snippet:
      "Plan mode is a peer review I get for free. Always start there. The prompt template I'll save: kickoff with phase breakdown.",
    updatedAt: "2 hours ago",
  },
  {
    courseSlug: "claude-code",
    moduleSlug: "setup",
    lessonSlug: "ghostty-zellij",
    snippet:
      "Need to install Ghostty + Zellij this weekend. dev / dev-new / dev-done loop is the actual unlock.",
    updatedAt: "yesterday",
  },
  {
    courseSlug: "design",
    moduleSlug: "tokens",
    lessonSlug: "why-tokens",
    snippet:
      "References vs system tokens. Don't import a 12-shade ramp. Only system tokens move when reskinning.",
    updatedAt: "3 days ago",
  },
  {
    courseSlug: "studio-os",
    moduleSlug: "stack",
    lessonSlug: "monorepo",
    snippet:
      "If two apps share brand, auth, schema, or design system → monorepo. Otherwise solo. The test is shared substrate.",
    updatedAt: "5 days ago",
  },
];

function lookupTitles(slug: { courseSlug: string; moduleSlug: string; lessonSlug: string }) {
  const course = curriculum.find((c) => c.slug === slug.courseSlug);
  const mod = course?.modules.find((m) => m.slug === slug.moduleSlug);
  const lesson = mod?.lessons.find((l) => l.slug === slug.lessonSlug);
  return { course, mod, lesson };
}

export default function NotesPage() {
  return (
    <div className="mx-auto max-w-[1240px]">
      <p className="text-[11px] uppercase tracking-[0.18em] text-charcoal/45">
        Notes
      </p>
      <h1 className="font-display mt-1 text-4xl leading-[1.0] tracking-[-0.02em] sm:text-5xl">
        What you&apos;ve been writing.
      </h1>
      <p className="mt-3 max-w-[60ch] text-base text-charcoal/65">
        Every note you take inside a lesson lands here. Search across all of
        them. Click to jump back to the lesson it lives on.
      </p>

      <div className="mt-10 flex items-center gap-2 rounded-full border border-charcoal/[0.08] bg-card px-4 py-2.5">
        <Search className="h-4 w-4 text-charcoal/40" />
        <input
          type="search"
          placeholder="Search notes..."
          className="flex-1 bg-transparent text-sm placeholder:text-charcoal/40 focus:outline-none"
        />
      </div>

      <ul className="mt-8 space-y-3">
        {sampleNotes.map((n, i) => {
          const { course, mod, lesson } = lookupTitles(n);
          if (!course || !mod || !lesson) return null;
          return (
            <li key={i}>
              <Link
                href={`/learn/${n.courseSlug}/${n.moduleSlug}/${n.lessonSlug}`}
                className="group flex items-start justify-between gap-4 rounded-2xl border border-charcoal/[0.08] bg-card p-5 transition-colors hover:border-charcoal/25"
              >
                <div className="flex flex-1 items-start gap-3">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-charcoal/40" />
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-charcoal/45">
                      {course.title} · {mod.title}
                    </div>
                    <div className="font-display mt-1 text-lg leading-tight tracking-[-0.01em]">
                      {lesson.title}
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm text-charcoal/70">
                      {n.snippet}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 text-[10px] uppercase tracking-[0.14em] text-charcoal/45">
                  {n.updatedAt}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-12 rounded-2xl border border-charcoal/[0.08] bg-card p-5 text-sm text-charcoal/60">
        Notes save automatically inside the lesson player and persist to the
        Supabase <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 font-mono text-[12px]">notes</code> table once auth is wired.
      </div>
    </div>
  );
}
