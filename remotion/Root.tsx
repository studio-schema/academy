import { Composition } from "remotion";
import { CarouselReel } from "./CarouselReel";
import { listCarousels } from "../src/lib/carousel/slide-data";

const FPS = 30;
const SEC_PER_SLIDE = 2.5;

export const RemotionRoot: React.FC = () => {
  const carousels = listCarousels();
  return (
    <>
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
    </>
  );
};
