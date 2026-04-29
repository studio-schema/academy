import { ImageResponse } from "next/og";
import { seriesPlanned } from "@/content/series";

export const runtime = "edge";
export const alt = "Studio Schema Series";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ slug: string }> }
) {
  const { slug } = await ctx.params;
  const item = seriesPlanned.find((s) => s.slug === slug);
  const title = item?.title ?? "Studio Schema Academy";
  const summary = item?.summary ?? "Co-working with Claude Code.";
  const hue = item?.hue ?? "oklch(0.85 0.06 155)";
  const type = item?.type ?? "feed";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: `linear-gradient(135deg, ${hue} 0%, oklch(0.96 0.01 155) 60%)`,
          color: "oklch(0.22 0.02 155)",
          padding: 80,
          fontFamily: "Inter Tight, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 14,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "oklch(0.22 0.02 155 / 0.55)",
          }}
        >
          <span>Studio Schema · Academy</span>
          <span>{type.replace("-", " ")}</span>
        </div>

        <div style={{ display: "flex", flex: 1, alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <h1
              style={{
                fontSize: 96,
                lineHeight: 0.95,
                margin: 0,
                letterSpacing: "-0.025em",
                fontWeight: 500,
                maxWidth: 1000,
              }}
            >
              {title}
            </h1>
            <p
              style={{
                marginTop: 28,
                fontSize: 28,
                lineHeight: 1.4,
                color: "oklch(0.22 0.02 155 / 0.7)",
                maxWidth: 980,
              }}
            >
              {summary}
            </p>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
