import { Sequence, AbsoluteFill, useVideoConfig } from "remotion";
import type {
  LessonScript,
  AudioManifest,
} from "../../src/lib/narration/types";
import { TitleCard } from "./scenes/TitleCard";
import { TalkScene } from "./scenes/TalkScene";
import { CodeTypeScene } from "./scenes/CodeTypeScene";
import { TerminalScene } from "./scenes/TerminalScene";
import { SlideScene } from "./scenes/SlideScene";
import { CursorScene } from "./scenes/CursorScene";
import { EndCard } from "./scenes/EndCard";
import { BrandHeader } from "./primitives/BrandHeader";
import { ProgressDots } from "./primitives/ProgressDots";

export interface LessonVideoProps {
  script: LessonScript;
  /** Audio manifest from `pnpm voice`. If null, we render silent placeholder durations from script hints. */
  audio?: AudioManifest | null;
  /** Slug used to resolve audio file paths. */
  audioSlug?: string;
  showCaptions?: boolean;
}

const FPS = 30;

/**
 * Top-level lesson composition.
 *
 * For each scene in script.scenes:
 *  - duration in frames = (audio segment duration if available else durationHint) * FPS
 *  - audio src = staticFile resolved from /audio/<slug>/scene-NN.mp3 if available
 *  - render the appropriate scene component
 */
export const LessonVideo: React.FC<LessonVideoProps> = ({
  script,
  audio,
  audioSlug,
  showCaptions = true,
}) => {
  const { fps } = useVideoConfig();

  let cursor = 0;
  const sceneSlots = script.scenes.map((scene, i) => {
    const audioSeg = audio?.segments[i];
    const durationSec = audioSeg?.durationSec ?? scene.durationHint;
    const durationFrames = Math.max(fps, Math.round(durationSec * fps));
    const from = cursor;
    cursor += durationFrames;
    const audioSrc =
      audioSeg && audioSlug ? `audio/${audioSlug}/${audioSeg.file}` : undefined;
    return { scene, durationFrames, from, audioSrc, index: i };
  });

  return (
    <AbsoluteFill
      style={{ background: "oklch(0.96 0.01 155)", overflow: "hidden" }}
    >
      {sceneSlots.map(({ scene, durationFrames, from, audioSrc, index }) => (
        <Sequence
          key={index}
          from={from}
          durationInFrames={durationFrames}
          name={`${index}-${scene.kind}`}
        >
          <RenderScene
            scene={scene}
            audioSrc={audioSrc}
            showCaptions={showCaptions}
          />
          {scene.kind !== "title" && scene.kind !== "end" && (
            <BrandHeader
              trackTitle={script.trackTitle}
              moduleTitle={script.moduleTitle}
              lessonTitle={script.lessonTitle}
              sceneIndex={index}
              totalScenes={script.scenes.length}
            />
          )}
          {scene.kind !== "title" && scene.kind !== "end" && (
            <ProgressDots total={script.scenes.length} active={index} />
          )}
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const RenderScene: React.FC<{
  scene: LessonScript["scenes"][number];
  audioSrc?: string | null;
  showCaptions?: boolean;
}> = ({ scene, audioSrc, showCaptions }) => {
  switch (scene.kind) {
    case "title":
      return <TitleCard scene={scene} audioSrc={audioSrc} />;
    case "talk":
      return (
        <TalkScene scene={scene} audioSrc={audioSrc} showCaptions={showCaptions} />
      );
    case "code-type":
      return (
        <CodeTypeScene
          scene={scene}
          audioSrc={audioSrc}
          showCaptions={showCaptions}
        />
      );
    case "terminal":
      return (
        <TerminalScene
          scene={scene}
          audioSrc={audioSrc}
          showCaptions={showCaptions}
        />
      );
    case "slide":
      return (
        <SlideScene scene={scene} audioSrc={audioSrc} showCaptions={showCaptions} />
      );
    case "cursor":
      return (
        <CursorScene
          scene={scene}
          audioSrc={audioSrc}
          showCaptions={showCaptions}
        />
      );
    case "end":
      return <EndCard scene={scene} audioSrc={audioSrc} />;
  }
};

export function totalLessonFrames(
  script: LessonScript,
  audio?: AudioManifest | null
): number {
  return script.scenes.reduce((sum, s, i) => {
    const dur = audio?.segments[i]?.durationSec ?? s.durationHint;
    return sum + Math.max(FPS, Math.round(dur * FPS));
  }, 0);
}
