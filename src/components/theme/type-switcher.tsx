"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Type } from "lucide-react";
import { useTheme } from "./theme-provider";
import { themeOrder, themes } from "@/lib/theme/presets";
import { cn } from "@/lib/utils";

export function TypeSwitcher({ className }: { className?: string }) {
  const { theme, setTheme, preset } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "group inline-flex items-center gap-2 rounded-full border border-charcoal/10 bg-cream/60 px-3.5 py-2 text-xs uppercase tracking-[0.18em] text-charcoal/70 backdrop-blur transition-all duration-200 hover:border-charcoal/30 hover:text-charcoal"
        )}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Switch typography theme"
      >
        <Type className="h-3.5 w-3.5" strokeWidth={2} />
        <span className="hidden sm:inline">{preset.label}</span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <button
              type="button"
              aria-label="Close theme menu"
              className="fixed inset-0 z-30 cursor-default"
              onClick={() => setOpen(false)}
            />
            <motion.div
              role="listbox"
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-[calc(100%+8px)] z-40 w-[320px] rounded-xl border border-charcoal/10 bg-cream/95 p-1.5 shadow-xl backdrop-blur"
            >
              {themeOrder.map((id) => {
                const t = themes[id];
                const active = id === theme;
                return (
                  <button
                    key={id}
                    role="option"
                    aria-selected={active}
                    type="button"
                    onClick={() => {
                      setTheme(id);
                      setOpen(false);
                    }}
                    className={cn(
                      "group flex w-full flex-col items-start gap-1 rounded-lg px-3 py-2.5 text-left transition-colors",
                      active
                        ? "bg-charcoal/[0.06]"
                        : "hover:bg-charcoal/[0.04]"
                    )}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className="text-base"
                        style={{
                          fontFamily:
                            id === "editorial"
                              ? "var(--font-fraunces)"
                              : id === "mono-tech"
                                ? "var(--font-space-grotesk)"
                                : "var(--font-anton)",
                          fontWeight:
                            id === "editorial" ? 500 : id === "mono-tech" ? 600 : 400,
                          letterSpacing:
                            id === "brutalist-editorial" ? "-0.03em" : "-0.02em",
                        }}
                      >
                        {t.label}
                      </span>
                      {active && (
                        <span className="text-[10px] uppercase tracking-[0.18em] text-brand">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-charcoal/50">
                      {t.display} · {t.body}
                    </p>
                    <p className="text-xs text-charcoal/60">{t.feel}</p>
                  </button>
                );
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
