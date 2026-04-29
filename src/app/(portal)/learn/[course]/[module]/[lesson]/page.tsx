import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Bookmark, FileText, Terminal } from "lucide-react";
import { curriculum } from "@/content/curriculum";
import { useMDXComponents } from "@/mdx-components";

interface RouteParams {
  course: string;
  module: string;
  lesson: string;
}

export async function generateStaticParams() {
  const params: RouteParams[] = [];
  for (const t of curriculum) {
    for (const m of t.modules) {
      for (const l of m.lessons) {
        params.push({ course: t.slug, module: m.slug, lesson: l.slug });
      }
    }
  }
  return params;
}

const mdxComponents = useMDXComponents({});

async function loadMDX(course: string, module: string, lesson: string) {
  try {
    const mod = await import(
      `@/content/courses/${course}/${module}/${lesson}.mdx`
    );
    return (mod.default ?? null) as React.ComponentType<{
      components?: typeof mdxComponents;
    }> | null;
  } catch {
    return null;
  }
}

export default async function LessonPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { course, module, lesson } = await params;
  const track = curriculum.find((t) => t.slug === course);
  const mod = track?.modules.find((m) => m.slug === module);
  const less = mod?.lessons.find((l) => l.slug === lesson);
  if (!track || !mod || !less) notFound();

  const flat = track.modules.flatMap((m) =>
    m.lessons.map((l) => ({ moduleSlug: m.slug, lessonSlug: l.slug }))
  );
  const idx = flat.findIndex(
    (x) => x.moduleSlug === mod.slug && x.lessonSlug === less.slug
  );
  const prev = idx > 0 ? flat[idx - 1] : null;
  const next = idx < flat.length - 1 ? flat[idx + 1] : null;

  const MDX = await loadMDX(course, module, lesson);

  return (
    <div className="mx-auto max-w-[1280px]">
      <Link
        href={`/learn/${track.slug}`}
        className="mb-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-charcoal/55 hover:text-charcoal"
      >
        <ArrowLeft className="h-3 w-3" /> {track.title}
      </Link>

      <div className="mb-6 text-[11px] uppercase tracking-[0.18em] text-charcoal/40">
        Module {String(track.modules.indexOf(mod) + 1).padStart(2, "0")} ·{" "}
        {mod.title}
      </div>

      <h1 className="font-display max-w-[20ch] text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] tracking-[var(--display-tracking,-0.02em)]">
        {less.title}
      </h1>

      <div className="mt-10 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-charcoal/[0.08] bg-card">
          {less.youtubeId ? (
            <div className="aspect-video bg-charcoal">
              <iframe
                src={`https://www.youtube.com/embed/${less.youtubeId}`}
                title={less.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          ) : (
            <div className="flex aspect-video items-center justify-center bg-charcoal text-cream/65">
              <div className="text-center">
                <p className="text-[10px] uppercase tracking-[0.18em] text-cream/40">
                  Video coming soon
                </p>
                <p className="font-display mt-2 text-xl">{less.title}</p>
              </div>
            </div>
          )}

          <div className="p-7 sm:p-10">
            {MDX ? (
              <article className="prose-lesson">
                <MDX components={mdxComponents} />
              </article>
            ) : (
              <div className="text-base text-charcoal/65">
                <p>
                  This lesson&apos;s MDX content lives at{" "}
                  <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 text-[12px]">
                    src/content/courses/{course}/{module}/{lesson}.mdx
                  </code>
                  . Author it once and the player picks it up automatically.
                </p>
                <p className="mt-3">
                  Custom MDX components available:{" "}
                  <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 text-[12px]">
                    &lt;Prompt&gt;
                  </code>
                  ,{" "}
                  <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 text-[12px]">
                    &lt;TerminalDemo&gt;
                  </code>
                  ,{" "}
                  <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 text-[12px]">
                    &lt;HookExample&gt;
                  </code>
                  ,{" "}
                  <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 text-[12px]">
                    &lt;MCPDiagram&gt;
                  </code>
                  ,{" "}
                  <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 text-[12px]">
                    &lt;Steps&gt;
                  </code>
                  ,{" "}
                  <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 text-[12px]">
                    &lt;Callout&gt;
                  </code>
                  ,{" "}
                  <code className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 text-[12px]">
                    &lt;Quiz&gt;
                  </code>
                  .
                </p>
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-3">
          <div className="rounded-2xl border border-charcoal/[0.08] bg-card p-5">
            <div className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-charcoal/45">
              <Terminal className="h-3 w-3" /> Resources
            </div>
            <p className="text-sm text-charcoal/65">
              Resources for this lesson appear here once linked in MDX
              frontmatter.
            </p>
          </div>

          <div className="rounded-2xl border border-charcoal/[0.08] bg-card p-5">
            <div className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-charcoal/45">
              <FileText className="h-3 w-3" /> Notes
            </div>
            <textarea
              placeholder="Type a note..."
              className="h-32 w-full resize-none rounded-lg border border-charcoal/[0.08] bg-paper px-3 py-2 text-sm text-charcoal/80 placeholder:text-charcoal/40 focus:border-charcoal/30 focus:outline-none"
            />
          </div>

          <button
            type="button"
            className="flex w-full items-center justify-between rounded-2xl border border-charcoal/[0.08] bg-card px-5 py-4 text-left text-sm hover:border-charcoal/20"
          >
            <span className="flex items-center gap-2 text-charcoal/70">
              <Bookmark className="h-4 w-4" /> Bookmark this moment
            </span>
            <span className="text-[10px] uppercase tracking-[0.14em] text-charcoal/45">
              0:00
            </span>
          </button>
        </aside>
      </div>

      <div className="mt-12 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/learn/${track.slug}/${prev.moduleSlug}/${prev.lessonSlug}`}
            className="group rounded-2xl border border-charcoal/[0.08] bg-card p-5 transition-colors hover:border-charcoal/25"
          >
            <div className="text-[10px] uppercase tracking-[0.18em] text-charcoal/45">
              Previous
            </div>
            <div className="font-display mt-2 text-lg">
              {
                track.modules.find((m) => m.slug === prev.moduleSlug)?.lessons.find(
                  (l) => l.slug === prev.lessonSlug
                )?.title
              }
            </div>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/learn/${track.slug}/${next.moduleSlug}/${next.lessonSlug}`}
            className="group rounded-2xl border border-charcoal/[0.08] bg-card p-5 text-right transition-colors hover:border-charcoal/25"
          >
            <div className="flex items-center justify-end gap-1 text-[10px] uppercase tracking-[0.18em] text-charcoal/45">
              Next <ArrowRight className="h-3 w-3" />
            </div>
            <div className="font-display mt-2 text-lg">
              {
                track.modules.find((m) => m.slug === next.moduleSlug)?.lessons.find(
                  (l) => l.slug === next.lessonSlug
                )?.title
              }
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}
