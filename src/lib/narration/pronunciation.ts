/**
 * Pronunciation dictionary applied as SSML phoneme tags in narration.
 *
 * Format: { "<term>": { arpabet: "<CMU Arpabet>" } }
 *
 * Why CMU Arpabet over IPA: ElevenLabs phoneme support is more reliable with
 * Arpabet (per their official docs).
 *
 * Terms here are case-INsensitive on lookup; the phoneme tag preserves the
 * original casing from the script.
 */
export interface Pronunciation {
  arpabet: string;
  /** Optional alternative used when said as a full word (e.g. "cluerk" not "K-L-E-R-K"). */
  alias?: string;
  /** Optional context note for the LLM rewrite step. */
  note?: string;
}

export const pronunciation: Record<string, Pronunciation> = {
  // --- Letter-acronyms (always spell out as letters)
  MCP: { arpabet: "EH M S IY P IY", note: "letters M-C-P, not 'mick-pee'" },
  MCPs: { arpabet: "EH M S IY P IY Z" },
  RSC: { arpabet: "AA R EH S S IY", note: "letters R-S-C" },
  MDX: { arpabet: "EH M D IY EH K S", note: "letters M-D-X" },
  CSS: { arpabet: "S IY EH S EH S" },
  RLS: { arpabet: "AA R EH L EH S", note: "Row Level Security" },
  CLI: { arpabet: "S IY EH L AY" },
  API: { arpabet: "EY P IY AY" },
  APIs: { arpabet: "EY P IY AY Z" },
  IDE: { arpabet: "AY D IY IY" },
  TTS: { arpabet: "T IY T IY EH S" },
  YT: { arpabet: "W AY T IY" },
  GSC: { arpabet: "JH IY EH S S IY" },
  SEO: { arpabet: "EH S IY OW" },
  OKLCH: { arpabet: "OW K EY L EY S IY EY CH" },
  TS: { arpabet: "T IY EH S" },
  TSX: { arpabet: "T IY EH S EH K S" },
  JSON: { arpabet: "JH EY S AH N", alias: "jay-son" },

  // --- Tools / brands (pronounced as words)
  Drizzle: { arpabet: "D R IH Z AH L", note: "with 'ih' not 'ee'" },
  Satori: { arpabet: "S AA T AO R IY" },
  Remotion: { arpabet: "R IH M OW SH AH N", note: "one o" },
  Lenis: { arpabet: "L EH N IH S" },
  Clerk: { arpabet: "K L ER K" },
  Supabase: { arpabet: "S UW P AH B EY S" },
  Vercel: { arpabet: "V ER S EH L" },
  Turbopack: { arpabet: "T ER B OW P AE K" },
  Tailwind: { arpabet: "T EY L W IH N D" },
  shadcn: { arpabet: "SH AE D S IY EH N", note: "letters: shad-cee-en" },
  GSAP: { arpabet: "G IY S AE P", note: "'jee-sap'" },
  Anthropic: { arpabet: "AE N TH R AA P IH K" },
  Studioschema: {
    arpabet: "S T UW D IY OW S K IY M AH",
    alias: "Studio Schema",
    note: "always two words: Studio Schema",
  },
  "Studio Schema": {
    arpabet: "S T UW D IY OW S K IY M AH",
    note: "two words",
  },
  Voidartworks: { arpabet: "V OY D AA R T W ER K S", note: "do not use; brand is Studio Schema" },
  Ghostty: { arpabet: "G OW S T IY" },
  Zellij: { arpabet: "Z EH L IY JH" },

  // --- Code / commands often spoken
  pnpm: { arpabet: "P IY EH N P IY EH M", note: "letters p-n-p-m" },
  npm: { arpabet: "EH N P IY EH M" },
  npx: { arpabet: "EH N P IY EH K S" },
  worktree: { arpabet: "W ER K T R IY" },
  worktrees: { arpabet: "W ER K T R IY Z" },
  oklch: { arpabet: "OW K EY L EY S IY EY CH", note: "function name; letters" },
};

/**
 * Wrap a string of narration text with SSML phoneme tags for any term in the
 * dictionary. Case-insensitive match; preserves original casing.
 *
 * Skips terms already inside an existing <phoneme> tag.
 */
export function applyPhonemes(text: string): string {
  const sorted = Object.keys(pronunciation).sort((a, b) => b.length - a.length);
  let out = text;
  for (const term of sorted) {
    const p = pronunciation[term];
    const pattern = new RegExp(`\\b${escapeRegex(term)}\\b`, "g");
    out = out.replace(pattern, (match, offset, full) => {
      // Skip if already inside a <phoneme> tag
      const before = full.slice(Math.max(0, offset - 200), offset);
      if (/<phoneme[^>]*$/.test(before)) return match;
      return `<phoneme alphabet="cmu-arpabet" ph="${p.arpabet}">${match}</phoneme>`;
    });
  }
  return out;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
