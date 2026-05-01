import { ImageResponse } from "next/og";
import { getCarousel } from "@/lib/carousel/slide-data";
import type { SlideContent, SlideKind } from "@/lib/carousel/slide-data";

export const runtime = "edge";
export const contentType = "image/png";

// Instagram / TikTok portrait
const SIZE = { width: 1080, height: 1350 };

// ─────────────────────────────────────────────────────────────────────────
// Brand tokens (cream paper · sage accent · charcoal ink)
// ─────────────────────────────────────────────────────────────────────────
const BG_PAPER = "#F5EFE3"; // warm cream paper
const BG_DARK = "#1F231F";  // near-black warm (for takeaway/cta)
const INK = "#262B27";      // charcoal foreground
const INK_MUTED = "rgba(38, 43, 39, 0.62)";
const INK_FAINT = "rgba(38, 43, 39, 0.42)";
const INK_HAIR = "rgba(38, 43, 39, 0.14)";
const SAGE = "#7C9F80";     // brand accent — chapter labels, chips, asterisk, screenshot border
const SAGE_SOFT = "rgba(124, 159, 128, 0.22)"; // highlighter underline
const CREAM = "#F5EFE3";
const CREAM_MUTED = "rgba(245, 239, 227, 0.7)";
const CREAM_FAINT = "rgba(245, 239, 227, 0.42)";

// Resolve the per-slide layout kind. Defaults to "highlight" so untyped slides
// still render coherently in the magazine template.
function resolveKind(slide: SlideContent, isCover: boolean, isCTA: boolean): SlideKind {
  if (slide.kind) return slide.kind;
  if (isCover) return "cover";
  if (isCTA) return "cta";
  if (slide.screenshot) return "screenshot";
  if (slide.bullets?.length) return "grid";
  if (slide.body && /[\${}]|^\$ |^# /m.test(slide.body)) return "code";
  return "highlight";
}

function shortFooter(title: string, max = 48): string {
  if (title.length <= max) return title;
  const first = title.split(/[.!?]/)[0];
  if (first && first.length <= max) return first;
  return title.slice(0, max - 1).trim() + "…";
}

// ─────────────────────────────────────────────────────────────────────────
// Font loading — fetch from Google Fonts CDN (cached per cold-start)
// ─────────────────────────────────────────────────────────────────────────
type FontDescriptor = {
  name: "Fraunces" | "Inter Tight" | "JetBrains Mono";
  weight: 400 | 500 | 600 | 700;
  style: "normal" | "italic";
  cssUrl: string;
};

const FONT_DESCRIPTORS: FontDescriptor[] = [
  {
    name: "Fraunces",
    weight: 500,
    style: "normal",
    cssUrl: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500&display=swap",
  },
  {
    name: "Fraunces",
    weight: 600,
    style: "normal",
    cssUrl: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&display=swap",
  },
  {
    name: "Inter Tight",
    weight: 400,
    style: "normal",
    cssUrl: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400&display=swap",
  },
  {
    name: "Inter Tight",
    weight: 500,
    style: "normal",
    cssUrl: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500&display=swap",
  },
  {
    name: "JetBrains Mono",
    weight: 400,
    style: "normal",
    cssUrl: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400&display=swap",
  },
];

let cachedFonts: { name: string; data: ArrayBuffer; weight: number; style: "normal" | "italic" }[] | null = null;

async function loadFonts() {
  if (cachedFonts) return cachedFonts;
  const loaded = await Promise.all(
    FONT_DESCRIPTORS.map(async (desc) => {
      // Force TTF served URL by impersonating IE9 — Google Fonts serves TTF
      // for legacy User-Agents that don't advertise woff2 support. Satori
      // doesn't support woff2; it needs TTF/OTF.
      const css = await fetch(desc.cssUrl, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; MSIE 9.0; Windows NT 6.1; WOW64; Trident/5.0)",
        },
      }).then((r) => r.text());
      const url = css.match(/src:\s*url\(([^)]+)\)/)?.[1];
      if (!url) {
        throw new Error(`Could not extract font URL for ${desc.name} ${desc.weight}`);
      }
      const data = await fetch(url).then((r) => r.arrayBuffer());
      return { name: desc.name, data, weight: desc.weight, style: desc.style };
    })
  );
  cachedFonts = loaded;
  return loaded;
}

// ─────────────────────────────────────────────────────────────────────────
// SVG primitives
// ─────────────────────────────────────────────────────────────────────────

const Asterisk = ({ size = 22, color = SAGE }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block" }}>
    <g stroke={color} strokeWidth="2" strokeLinecap="round">
      <line x1="12" y1="3" x2="12" y2="21" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
      <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
    </g>
  </svg>
);

const NumChip = ({ n, dark = false }: { n: number | string; dark?: boolean }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: 38,
      height: 38,
      borderRadius: 8,
      background: dark ? CREAM : SAGE,
      color: dark ? INK : CREAM,
      fontFamily: "JetBrains Mono",
      fontSize: 16,
      fontWeight: 500,
      letterSpacing: "0.06em",
    }}
  >
    {typeof n === "number" ? String(n).padStart(2, "0") : n}
  </div>
);

// Topographic-pattern background (very low alpha sage on cream)
const TopoBg = () => (
  <svg
    width="1080"
    height="1350"
    viewBox="0 0 1080 1350"
    style={{ position: "absolute", inset: 0, opacity: 0.18 }}
  >
    {Array.from({ length: 16 }).map((_, i) => (
      <path
        key={i}
        d={`M -100 ${i * 90 + 60} Q 270 ${i * 90 + 30 + (i % 2 ? 20 : -20)} 540 ${i * 90 + 60} T 1180 ${i * 90 + 60}`}
        stroke={SAGE}
        strokeWidth="1"
        fill="none"
        opacity={0.6}
      />
    ))}
  </svg>
);

// ─────────────────────────────────────────────────────────────────────────
// Layout primitives
// ─────────────────────────────────────────────────────────────────────────

interface FrameProps {
  slide: SlideContent;
  carouselTitle: string;
  slideIndex: number;
  total: number;
  isDark?: boolean;
  /** Request origin used to resolve /shots/* image URLs at edge runtime. */
  origin: string;
}

function Header({ isDark, slideIndex, total }: { isDark: boolean; slideIndex: number; total: number }) {
  const ink = isDark ? CREAM_MUTED : INK_MUTED;
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: 16,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: ink,
        fontFamily: "Inter Tight",
      }}
    >
      <span style={{ display: "flex" }}>Studio Schema · Academy</span>
      <span style={{ display: "flex" }}>
        {String(slideIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
    </div>
  );
}

function Footer({ carouselTitle, isDark }: { carouselTitle: string; isDark: boolean }) {
  const ink = isDark ? CREAM_FAINT : INK_FAINT;
  const hair = isDark ? "rgba(245,239,227,0.16)" : INK_HAIR;
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: 14,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: ink,
        fontFamily: "Inter Tight",
        borderTop: `1px solid ${hair}`,
        paddingTop: 22,
      }}
    >
      <span style={{ display: "flex" }}>{shortFooter(carouselTitle)}</span>
      <span style={{ display: "flex" }}>studioschema.studio/academy</span>
    </div>
  );
}

// Renders heading with optional sage highlighter underline on the matched substring.
function HighlightedHeading({
  heading,
  highlight,
  fontSize,
  isDark,
  align = "left",
}: {
  heading: string;
  highlight?: string;
  fontSize: number;
  isDark: boolean;
  align?: "left" | "center";
}) {
  const ink = isDark ? CREAM : INK;

  // Without highlight: a single text node — no flexWrap to keep Satori happy.
  if (!highlight || !heading.includes(highlight)) {
    return (
      <div
        style={{
          display: "flex",
          fontFamily: "Fraunces",
          fontSize,
          lineHeight: 0.96,
          letterSpacing: "-0.025em",
          fontWeight: 500,
          color: ink,
          justifyContent: align === "center" ? "center" : "flex-start",
        }}
      >
        {heading}
      </div>
    );
  }

  // With highlight: pre / match / post on one line, sage marker under match.
  const idx = heading.indexOf(highlight);
  const pre = heading.slice(0, idx);
  const post = heading.slice(idx + highlight.length);

  const highlighterStyle: React.CSSProperties = {
    display: "flex",
    background: `linear-gradient(180deg, transparent 0%, transparent 62%, ${SAGE_SOFT} 62%, ${SAGE_SOFT} 96%, transparent 96%)`,
    padding: "0 0.05em",
  };

  return (
    <div
      style={{
        display: "flex",
        fontFamily: "Fraunces",
        fontSize,
        lineHeight: 0.96,
        letterSpacing: "-0.025em",
        fontWeight: 500,
        color: ink,
        flexWrap: "wrap",
        gap: "0 0.28em",
        justifyContent: align === "center" ? "center" : "flex-start",
      }}
    >
      {pre.length > 0 && <span style={{ display: "flex" }}>{pre}</span>}
      <span style={highlighterStyle}>{highlight}</span>
      {post.length > 0 && <span style={{ display: "flex" }}>{post}</span>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Layout: Cover
// ─────────────────────────────────────────────────────────────────────────
function CoverLayout({ slide, carouselTitle, slideIndex, total }: FrameProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: BG_PAPER,
        padding: 64,
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      <TopoBg />
      <div style={{ display: "flex", flexDirection: "column", gap: 0, position: "relative", flex: 1 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          {slide.kicker && (
            <div
              style={{
                display: "flex",
                fontSize: 14,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: SAGE,
                fontFamily: "Inter Tight",
                fontWeight: 500,
              }}
            >
              {slide.kicker}
            </div>
          )}
          <Asterisk size={28} />
        </div>

        <div style={{ flex: 1, display: "flex" }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <HighlightedHeading
            heading={slide.heading}
            highlight={slide.highlight}
            fontSize={108}
            isDark={false}
          />
          {slide.subhead && (
            <div
              style={{
                display: "flex",
                fontSize: 30,
                lineHeight: 1.32,
                color: INK_MUTED,
                fontFamily: "Inter Tight",
                maxWidth: 880,
              }}
            >
              {slide.subhead}
            </div>
          )}
        </div>
      </div>

      <Footer carouselTitle={carouselTitle} isDark={false} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Layout: Highlight (single huge serif line)
// ─────────────────────────────────────────────────────────────────────────
function HighlightLayout({ slide, carouselTitle, slideIndex, total }: FrameProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: BG_PAPER,
        padding: 64,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header isDark={false} slideIndex={slideIndex} total={total} />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 32,
          paddingTop: 40,
        }}
      >
        {slide.kicker && (
          <div
            style={{
              display: "flex",
              fontSize: 14,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: SAGE,
              fontFamily: "Inter Tight",
              fontWeight: 500,
            }}
          >
            {slide.kicker}
          </div>
        )}
        <HighlightedHeading
          heading={slide.heading}
          highlight={slide.highlight}
          fontSize={84}
          isDark={false}
        />
        {slide.subhead && (
          <div
            style={{
              display: "flex",
              fontSize: 26,
              lineHeight: 1.42,
              color: INK_MUTED,
              fontFamily: "Inter Tight",
              maxWidth: 860,
            }}
          >
            {slide.subhead}
          </div>
        )}
        {slide.body && !slide.subhead && (
          <div
            style={{
              display: "flex",
              fontSize: 24,
              lineHeight: 1.5,
              color: INK_MUTED,
              fontFamily: "Inter Tight",
              maxWidth: 860,
              whiteSpace: "pre-wrap",
            }}
          >
            {slide.body}
          </div>
        )}
      </div>

      <Footer carouselTitle={carouselTitle} isDark={false} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Layout: Grid (numbered cards)
// ─────────────────────────────────────────────────────────────────────────
function GridLayout({ slide, carouselTitle, slideIndex, total }: FrameProps) {
  const items = slide.bullets ?? [];
  const gridCols = items.length > 4 ? 2 : items.length > 1 ? 1 : 1;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: BG_PAPER,
        padding: 64,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header isDark={false} slideIndex={slideIndex} total={total} />

      <div style={{ paddingTop: 28, display: "flex", flexDirection: "column", gap: 18 }}>
        {slide.kicker && (
          <div
            style={{
              display: "flex",
              fontSize: 14,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: SAGE,
              fontFamily: "Inter Tight",
              fontWeight: 500,
            }}
          >
            {slide.kicker}
          </div>
        )}
        <HighlightedHeading
          heading={slide.heading}
          highlight={slide.highlight}
          fontSize={56}
          isDark={false}
        />
        {slide.subhead && (
          <div
            style={{
              display: "flex",
              fontSize: 22,
              lineHeight: 1.45,
              color: INK_MUTED,
              fontFamily: "Inter Tight",
              maxWidth: 860,
            }}
          >
            {slide.subhead}
          </div>
        )}
      </div>

      <div
        style={{
          marginTop: 32,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 16,
              alignItems: "flex-start",
              background: "rgba(255,255,255,0.55)",
              border: `1px solid ${INK_HAIR}`,
              borderRadius: 14,
              padding: "16px 20px",
            }}
          >
            <NumChip n={i + 1} />
            <div
              style={{
                display: "flex",
                fontSize: 22,
                lineHeight: 1.4,
                color: INK,
                fontFamily: "Inter Tight",
                flex: 1,
                paddingTop: 4,
              }}
            >
              {item}
            </div>
          </div>
        ))}
      </div>

      <Footer carouselTitle={carouselTitle} isDark={false} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Layout: SimpleCode — paragraphs of monospace inside a dark surface.
// Avoids the line-mapping that triggered Satori's text-trim bug.
// ─────────────────────────────────────────────────────────────────────────
function SimpleCodeLayout({ slide, carouselTitle, slideIndex, total }: FrameProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: BG_PAPER,
        padding: 64,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header isDark={false} slideIndex={slideIndex} total={total} />

      {slide.kicker && (
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 14,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: SAGE,
            fontFamily: "Inter Tight",
            fontWeight: 500,
          }}
        >
          {slide.kicker}
        </div>
      )}

      <div style={{ display: "flex", marginTop: 14 }}>
        <HighlightedHeading
          heading={slide.heading}
          highlight={slide.highlight}
          fontSize={48}
          isDark={false}
        />
      </div>

      <div
        style={{
          marginTop: 28,
          flex: 1,
          display: "flex",
          background: BG_DARK,
          borderRadius: 14,
          padding: "28px 30px",
          color: CREAM,
          fontFamily: "JetBrains Mono",
          fontSize: 21,
          lineHeight: 1.55,
          whiteSpace: "pre-wrap",
        }}
      >
        {slide.body ?? ""}
      </div>

      {slide.subhead && (
        <div
          style={{
            display: "flex",
            fontSize: 20,
            lineHeight: 1.4,
            color: INK_MUTED,
            fontFamily: "Inter Tight",
            marginTop: 18,
          }}
        >
          {slide.subhead}
        </div>
      )}

      <div style={{ display: "flex", marginTop: 18 }}>
        <Footer carouselTitle={carouselTitle} isDark={false} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Layout: Code (dark surface, mono) — kept as legacy / scratch
// ─────────────────────────────────────────────────────────────────────────
function CodeLayout({ slide, carouselTitle, slideIndex, total }: FrameProps) {
  const lines = (slide.body ?? "").split("\n");
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: BG_PAPER,
        padding: 64,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header isDark={false} slideIndex={slideIndex} total={total} />

      {slide.kicker && (
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 14,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: SAGE,
            fontFamily: "Inter Tight",
            fontWeight: 500,
          }}
        >
          {slide.kicker}
        </div>
      )}

      <div style={{ display: "flex", marginTop: 14 }}>
        <HighlightedHeading
          heading={slide.heading}
          highlight={slide.highlight}
          fontSize={48}
          isDark={false}
        />
      </div>

      <div
        style={{
          marginTop: 28,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          background: BG_DARK,
          borderRadius: 14,
          padding: "26px 28px",
        }}
      >
        {lines.map((line, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              fontFamily: "JetBrains Mono",
              fontSize: 22,
              lineHeight: 1.55,
              color: CREAM,
              minHeight: line.length === 0 ? 28 : undefined,
            }}
          >
            {line.length === 0 ? " " : line}
          </div>
        ))}
      </div>

      {slide.subhead && (
        <div
          style={{
            display: "flex",
            fontSize: 20,
            lineHeight: 1.4,
            color: INK_MUTED,
            fontFamily: "Inter Tight",
            marginTop: 18,
          }}
        >
          {slide.subhead}
        </div>
      )}

      <div style={{ display: "flex", marginTop: 18 }}>
        <Footer carouselTitle={carouselTitle} isDark={false} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Layout: Screenshot (full-bleed embed with sage border)
// ─────────────────────────────────────────────────────────────────────────
function ScreenshotLayout({ slide, carouselTitle, slideIndex, total, origin }: FrameProps) {
  // Build a fully-qualified URL from the request origin so it works in dev
  // (localhost:3000) and on Vercel.
  const src = slide.screenshot ? `${origin}/shots/${slide.screenshot}` : null;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: BG_PAPER,
        padding: 56,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header isDark={false} slideIndex={slideIndex} total={total} />

      {slide.kicker && (
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 14,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: SAGE,
            fontFamily: "Inter Tight",
            fontWeight: 500,
          }}
        >
          {slide.kicker}
        </div>
      )}

      <div style={{ display: "flex", marginTop: 12 }}>
        <HighlightedHeading
          heading={slide.heading}
          highlight={slide.highlight}
          fontSize={44}
          isDark={false}
        />
      </div>

      <div
        style={{
          marginTop: 24,
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: `2px solid ${SAGE}`,
          borderRadius: 16,
          background: "rgba(124, 159, 128, 0.10)",
          overflow: "hidden",
        }}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={slide.heading}
            width="100%"
            height="100%"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />
        ) : (
          <div
            style={{
              display: "flex",
              fontFamily: "JetBrains Mono",
              fontSize: 14,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: SAGE,
            }}
          >
            · screenshot slot ·
          </div>
        )}
      </div>

      {slide.caption && (
        <div
          style={{
            display: "flex",
            fontSize: 18,
            lineHeight: 1.45,
            color: INK_MUTED,
            fontFamily: "Inter Tight",
            marginTop: 14,
          }}
        >
          {slide.caption}
        </div>
      )}

      <div style={{ display: "flex", marginTop: 16 }}>
        <Footer carouselTitle={carouselTitle} isDark={false} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Layout: Takeaway (dark, bold single line)
// ─────────────────────────────────────────────────────────────────────────
function TakeawayLayout({ slide, carouselTitle, slideIndex, total }: FrameProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: BG_DARK,
        padding: 64,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header isDark={true} slideIndex={slideIndex} total={total} />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 32,
        }}
      >
        {slide.kicker && (
          <div
            style={{
              display: "flex",
              fontSize: 14,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: SAGE,
              fontFamily: "Inter Tight",
              fontWeight: 500,
            }}
          >
            {slide.kicker}
          </div>
        )}
        <HighlightedHeading
          heading={slide.heading}
          highlight={slide.highlight}
          fontSize={88}
          isDark={true}
        />
        {slide.subhead && (
          <div
            style={{
              display: "flex",
              fontSize: 26,
              lineHeight: 1.42,
              color: CREAM_MUTED,
              fontFamily: "Inter Tight",
              maxWidth: 860,
            }}
          >
            {slide.subhead}
          </div>
        )}
      </div>

      <Footer carouselTitle={carouselTitle} isDark={true} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Layout: CTA (dark, single CTA pill)
// ─────────────────────────────────────────────────────────────────────────
function CTALayout({ slide, carouselTitle, slideIndex, total }: FrameProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: BG_DARK,
        padding: 64,
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      <Header isDark={true} slideIndex={slideIndex} total={total} />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
        }}
      >
        {slide.kicker && (
          <div
            style={{
              display: "flex",
              fontSize: 14,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: SAGE,
              fontFamily: "Inter Tight",
              fontWeight: 500,
            }}
          >
            {slide.kicker}
          </div>
        )}
        <HighlightedHeading
          heading={slide.heading}
          highlight={slide.highlight}
          fontSize={88}
          isDark={true}
        />
        {slide.subhead && (
          <div
            style={{
              display: "flex",
              fontSize: 24,
              lineHeight: 1.4,
              color: CREAM_MUTED,
              fontFamily: "Inter Tight",
              maxWidth: 760,
            }}
          >
            {slide.subhead}
          </div>
        )}
        {slide.body && !slide.subhead && (
          <div
            style={{
              display: "flex",
              fontSize: 24,
              lineHeight: 1.4,
              color: CREAM_MUTED,
              fontFamily: "Inter Tight",
              maxWidth: 760,
              whiteSpace: "pre-wrap",
            }}
          >
            {slide.body}
          </div>
        )}
      </div>

      <Footer carouselTitle={carouselTitle} isDark={true} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Route handler
// ─────────────────────────────────────────────────────────────────────────
export async function GET(
  req: Request,
  ctx: { params: Promise<{ slug: string; idx: string }> }
) {
  const origin = new URL(req.url).origin;
  const { slug, idx } = await ctx.params;
  const carousel = getCarousel(slug);
  if (!carousel) {
    return new Response("Carousel not found", { status: 404 });
  }
  const slideIndex = Number.parseInt(idx, 10);
  const slide = carousel.slides[slideIndex];
  if (!slide) {
    return new Response("Slide out of range", { status: 404 });
  }

  const total = carousel.slides.length;
  const isCover = slideIndex === 0;
  const isCTA = slideIndex === total - 1;
  const kind = resolveKind(slide, isCover, isCTA);

  const fonts = await loadFonts();

  const frameProps: FrameProps = {
    slide,
    carouselTitle: carousel.title,
    slideIndex,
    total,
    origin,
  };

  let body: React.ReactElement;
  switch (kind) {
    case "cover":
      body = <CoverLayout {...frameProps} />;
      break;
    case "grid":
      body = <GridLayout {...frameProps} />;
      break;
    case "code":
      body = <SimpleCodeLayout {...frameProps} />;
      break;
    case "screenshot":
      body = <ScreenshotLayout {...frameProps} />;
      break;
    case "takeaway":
      body = <TakeawayLayout {...frameProps} />;
      break;
    case "cta":
      body = <CTALayout {...frameProps} />;
      break;
    case "highlight":
    default:
      body = <HighlightLayout {...frameProps} />;
  }

  return new ImageResponse(body, {
    ...SIZE,
    fonts: fonts as never,
  });
}
