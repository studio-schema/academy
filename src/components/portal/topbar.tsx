"use client";

import Link from "next/link";
import { Search, Menu } from "lucide-react";
import { TypeSwitcher } from "@/components/theme/type-switcher";

export function PortalTopbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-charcoal/[0.06] bg-paper/80 backdrop-blur">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          aria-label="Open navigation"
          className="rounded-lg p-2 text-charcoal/60 hover:bg-charcoal/[0.05] lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden flex-1 items-center gap-2 md:flex">
          <Search className="h-4 w-4 text-charcoal/40" />
          <input
            type="search"
            placeholder="Search lessons, prompts, MCPs..."
            className="w-full max-w-md bg-transparent text-sm text-charcoal/80 placeholder:text-charcoal/40 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <TypeSwitcher />
          <Link
            href="/"
            className="text-[11px] uppercase tracking-[0.16em] text-charcoal/55 hover:text-charcoal"
          >
            Studio &rarr;
          </Link>
        </div>
      </div>
    </header>
  );
}
