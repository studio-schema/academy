export type ThemeId = "editorial" | "mono-tech" | "brutalist-editorial";

export interface ThemePreset {
  id: ThemeId;
  label: string;
  feel: string;
  display: string;
  body: string;
  mono: string;
  accent?: string;
}

export const themes: Record<ThemeId, ThemePreset> = {
  editorial: {
    id: "editorial",
    label: "Editorial",
    feel: "Magazine-grade. Literary. Quietly confident.",
    display: "Fraunces",
    body: "Inter Tight",
    mono: "JetBrains Mono",
    accent: "Fraunces Italic",
  },
  "mono-tech": {
    id: "mono-tech",
    label: "Mono-Tech",
    feel: "Quietly technical. Terminal-adjacent. Software studio energy.",
    display: "Space Grotesk",
    body: "Satoshi",
    mono: "JetBrains Mono",
  },
  "brutalist-editorial": {
    id: "brutalist-editorial",
    label: "Brutalist-Editorial",
    feel: "High-contrast. Art-direction forward. Scroll-driven layout-friendly.",
    display: "Anton",
    body: "Satoshi",
    accent: "Fraunces Italic",
    mono: "JetBrains Mono",
  },
};

export const themeOrder: ThemeId[] = [
  "editorial",
  "mono-tech",
  "brutalist-editorial",
];

export const DEFAULT_THEME: ThemeId = "editorial";

export const THEME_STORAGE_KEY = "academy-theme";
