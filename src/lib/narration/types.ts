/**
 * Shape of the narration script that flows from MDX → voiceover → Remotion.
 * Stable contract — all three scripts read/write this format.
 */

export type SceneKind =
  | "title"      // cold-open: lesson title, big type
  | "talk"       // pure narration over animated typography
  | "code-type"  // narration + code typing animation
  | "terminal"   // narration + fake terminal stdout
  | "slide"      // narration + key-point slide (carousel-like)
  | "cursor"     // narration + synthetic cursor demo
  | "end";       // CTA + next-up preview

export interface BaseScene {
  kind: SceneKind;
  /** Plain spoken text, no SSML. The voice script wraps phonemes at TTS time. */
  text: string;
  /** Pre-built SSML, including <phoneme> tags. Voice script uses this verbatim. */
  ssml: string;
  /** Hint for visuals / scene length in seconds. Real duration measured from rendered audio. */
  durationHint: number;
}

export interface TitleScene extends BaseScene {
  kind: "title";
  meta: {
    track: string;
    moduleTitle: string;
    lessonTitle: string;
  };
}

export interface TalkScene extends BaseScene {
  kind: "talk";
  meta: { headline?: string };
}

export interface CodeTypeScene extends BaseScene {
  kind: "code-type";
  meta: {
    language: "ts" | "tsx" | "js" | "json" | "bash" | "css" | "mdx";
    code: string;
    /** Optional caption shown above the code block. */
    caption?: string;
  };
}

export interface TerminalScene extends BaseScene {
  kind: "terminal";
  meta: {
    title?: string;
    /** Lines as if typed into a terminal. Lines starting with `$ ` are treated as input. */
    lines: string[];
  };
}

export interface SlideScene extends BaseScene {
  kind: "slide";
  meta: {
    headline: string;
    bullets?: string[];
    hue?: string;
  };
}

export interface CursorScene extends BaseScene {
  kind: "cursor";
  meta: {
    /** Background screenshot or component rendered behind the cursor (slug from /assets). */
    backdrop?: string;
    /** Path the cursor moves through, [{x,y,clickAt?}] in normalized 0..1 coords. */
    path: { x: number; y: number; click?: boolean }[];
  };
}

export interface EndScene extends BaseScene {
  kind: "end";
  meta: {
    nextLessonTitle?: string;
    cta?: string;
  };
}

export type Scene =
  | TitleScene
  | TalkScene
  | CodeTypeScene
  | TerminalScene
  | SlideScene
  | CursorScene
  | EndScene;

export interface LessonScript {
  /** Slug path used in routing: e.g. "claude-code/foundations/welcome" */
  path: string;
  trackTitle: string;
  moduleTitle: string;
  lessonTitle: string;
  /** Total target duration in seconds (sum of scene hints). */
  totalDurationHint: number;
  scenes: Scene[];
  /** When the script was generated. */
  generatedAt: string;
  /** Model that generated it. */
  generator: string;
}

/**
 * Audio manifest written by `pnpm voice` next to the mp3s.
 * Indexed by scene index in the original script.
 */
export interface AudioManifest {
  scriptPath: string;
  voiceId: string;
  generatedAt: string;
  segments: {
    index: number;
    file: string;
    /** Measured duration in seconds (via ffprobe). */
    durationSec: number;
    /** Bytes for sanity. */
    bytes: number;
  }[];
}
