import { ImageResponse } from "next/og";
import { getCarousel } from "@/lib/carousel/slide-data";

export const runtime = "edge";
export const contentType = "image/png";

// Instagram / TikTok portrait
const SIZE = { width: 1080, height: 1350 };

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ slug: string; idx: string }> }
) {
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
  const hue = slide.hue ?? carousel.hue;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: `linear-gradient(160deg, ${hue} 0%, oklch(0.96 0.01 155) 65%)`,
          color: "oklch(0.22 0.02 155)",
          padding: 80,
          fontFamily: "Inter Tight, system-ui, sans-serif",
        }}
      >
        {/* Top header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(40, 50, 50, 0.55)",
          }}
        >
          <span style={{ display: "flex" }}>Studio Schema · Academy</span>
          <span style={{ display: "flex" }}>
            {String(slideIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        {/* Body */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: isCover ? "flex-end" : "center",
            paddingTop: isCover ? 0 : 40,
          }}
        >
          {slide.kicker && (
            <div
              style={{
                display: "flex",
                fontSize: 18,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(40, 50, 50, 0.7)",
                marginBottom: 24,
              }}
            >
              {slide.kicker}
            </div>
          )}
          <div
            style={{
              display: "flex",
              fontSize: isCover ? 110 : isCTA ? 96 : 84,
              lineHeight: 0.95,
              letterSpacing: "-0.025em",
              fontWeight: 500,
              maxWidth: 920,
              margin: 0,
            }}
          >
            {slide.heading}
          </div>
          {slide.body && (
            <div
              style={{
                display: "flex",
                marginTop: 28,
                fontSize: 30,
                lineHeight: 1.4,
                color: "rgba(40, 50, 50, 0.7)",
                maxWidth: 880,
              }}
            >
              {slide.body}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 16,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(40, 50, 50, 0.55)",
            borderTop: "1px solid rgba(40, 50, 50, 0.12)",
            paddingTop: 24,
          }}
        >
          <span style={{ display: "flex" }}>{carousel.title}</span>
          <span style={{ display: "flex" }}>studioschema.studio/academy</span>
        </div>
      </div>
    ),
    { ...SIZE }
  );
}
