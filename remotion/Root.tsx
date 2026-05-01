import { Composition } from "remotion";
import { CarouselReel } from "./CarouselReel";
import { LessonVideo, totalLessonFrames } from "./lesson/LessonVideo";
import { listCarousels } from "../src/lib/carousel/slide-data";
import { mockScript } from "./lesson/mock-script";

const FPS = 30;
const SEC_PER_SLIDE = 2.5;

export const RemotionRoot: React.FC = () => {
  const carousels = listCarousels();
  return (
    <>
      {/* Carousel reels (existing) */}
      {carousels.map((c) => (
        <Composition
          key={c.slug}
          id={`reel-${c.slug}`}
          component={CarouselReel}
          durationInFrames={Math.ceil(c.slides.length * SEC_PER_SLIDE * FPS)}
          fps={FPS}
          width={1080}
          height={1920}
          defaultProps={{ slug: c.slug }}
        />
      ))}

      {/* Lesson preview — pure mock content, no audio. Use this in Remotion Studio
          to iterate on visuals without paying for narration or TTS calls. */}
      <Composition
        id="lesson-preview"
        component={LessonVideo as unknown as React.ComponentType<Record<string, unknown>>}
        durationInFrames={totalLessonFrames(mockScript, null)}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{
          script: mockScript as unknown as Record<string, unknown>,
          audio: null,
          audioSlug: undefined,
          showCaptions: true,
        }}
      />
    </>
  );
};
