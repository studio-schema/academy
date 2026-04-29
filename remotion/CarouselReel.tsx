import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { getCarousel } from "../src/lib/carousel/slide-data";

const SEC_PER_SLIDE = 2.5;

export const CarouselReel: React.FC<{ slug: string }> = ({ slug }) => {
  const carousel = getCarousel(slug);
  const { fps } = useVideoConfig();
  if (!carousel) return null;

  const slideFrames = Math.round(SEC_PER_SLIDE * fps);

  return (
    <AbsoluteFill style={{ background: "oklch(0.96 0.01 155)" }}>
      {carousel.slides.map((slide, i) => (
        <Sequence
          key={i}
          from={i * slideFrames}
          durationInFrames={slideFrames + 6}
        >
          <Slide
            slide={slide}
            index={i}
            total={carousel.slides.length}
            carouselTitle={carousel.title}
            hue={slide.hue ?? carousel.hue}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

interface SlideProps {
  slide: ReturnType<typeof getCarousel>["slides"][number];
  index: number;
  total: number;
  carouselTitle: string;
  hue: string;
}

const Slide: React.FC<SlideProps> = ({
  slide,
  index,
  total,
  carouselTitle,
  hue,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = spring({
    frame,
    fps,
    config: { damping: 200 },
  });
  const drift = interpolate(frame, [0, fps * 2.5], [0, 24]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${hue} 0%, oklch(0.96 0.01 155) 65%)`,
        padding: 96,
        display: "flex",
        flexDirection: "column",
        opacity: fadeIn,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 22,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "rgba(40, 50, 50, 0.55)",
        }}
      >
        <span style={{ display: "flex" }}>Studio Schema · Academy</span>
        <span style={{ display: "flex" }}>
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          transform: `translateY(${-drift}px)`,
        }}
      >
        {slide.kicker && (
          <div
            style={{
              display: "flex",
              fontSize: 24,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(40, 50, 50, 0.65)",
              marginBottom: 36,
            }}
          >
            {slide.kicker}
          </div>
        )}
        <div
          style={{
            display: "flex",
            fontSize: index === 0 ? 130 : 100,
            lineHeight: 0.96,
            letterSpacing: "-0.025em",
            fontWeight: 500,
            color: "oklch(0.22 0.02 155)",
            maxWidth: 920,
          }}
        >
          {slide.heading}
        </div>
        {slide.body && (
          <div
            style={{
              display: "flex",
              marginTop: 36,
              fontSize: 36,
              lineHeight: 1.4,
              color: "rgba(40, 50, 50, 0.7)",
              maxWidth: 880,
            }}
          >
            {slide.body}
          </div>
        )}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 20,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "rgba(40, 50, 50, 0.55)",
          borderTop: "1px solid rgba(40, 50, 50, 0.12)",
          paddingTop: 28,
        }}
      >
        <span style={{ display: "flex" }}>{carouselTitle}</span>
        <span style={{ display: "flex" }}>studioschema.studio/academy</span>
      </div>
    </AbsoluteFill>
  );
};
