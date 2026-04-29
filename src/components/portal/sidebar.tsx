"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  GraduationCap,
  Library,
  Notebook,
  Award,
  Settings,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const groups = [
  {
    title: "Learn",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { label: "Continue", href: "/learn", icon: GraduationCap },
    ],
  },
  {
    title: "Library",
    items: [
      { label: "Prompt vault", href: "/library", icon: Library },
      { label: "Notes", href: "/notes", icon: Notebook },
      { label: "Certificates", href: "/certificates", icon: Award },
    ],
  },
  {
    title: "Account",
    items: [{ label: "Settings", href: "/settings", icon: Settings }],
  },
];

export function PortalSidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:flex lg:w-60 lg:flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center px-6">
          <Link href="/" className="flex items-center gap-2">
            <span
              className="font-display text-2xl text-cream"
              style={{ letterSpacing: "-0.04em" }}
            >
              Studio Schema
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-cream/40 lg:block">
              Academy
            </span>
          </Link>
        </div>

        <nav className="flex-1 space-y-6 px-3 py-4">
          {groups.map((g) => (
            <div key={g.title}>
              <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream/30">
                {g.title}
              </p>
              <ul className="space-y-0.5">
                {g.items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    pathname === item.href ||
                    (item.href !== "/dashboard" &&
                      pathname?.startsWith(item.href));
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150",
                          active
                            ? "bg-cream/10 text-cream"
                            : "text-cream/55 hover:bg-cream/[0.06] hover:text-cream/85"
                        )}
                      >
                        <Icon className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-cream/[0.06] px-4 py-4">
          <Link
            href="/pricing"
            className="flex items-center gap-2 rounded-lg bg-cream/[0.05] px-3 py-2.5 text-xs text-cream/80 transition-colors hover:bg-cream/[0.1]"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-light" />
            <span className="flex-1">Upgrade to Premium</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
