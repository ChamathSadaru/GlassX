"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Moon,
  Search,
  SlidersHorizontal,
  Sparkles,
  Sun,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  GlassButton,
  GlassDrawer,
  GlassSlider,
} from "@/components/glassx";
import { useGlassX, type GlassMaterial } from "@/lib/glassx";
import { INDIVIDUAL_COMPONENTS } from "@/lib/docs-components";

const SECTION_LINKS = [
  { href: "/docs", label: "Introduction" },
  { href: "/docs/components", label: "Components" },
  { href: "/docs/components/ai-elements", label: "AI Elements" },
  { href: "/docs/installation", label: "Installation" },
  { href: "/docs/theming", label: "Theming" },
  { href: "/docs/auto-skeleton", label: "Auto Skeleton" },
  { href: "/docs/changelog", label: "Changelog" },
];

const MATERIAL_LIST: { value: GlassMaterial; label: string }[] = [
  { value: "ios-clear", label: "iOS Clear" },
  { value: "macos-frosted", label: "Frosted" },
  { value: "obsidian", label: "Obsidian" },
  { value: "aurora", label: "Aurora" },
  { value: "clear", label: "Clear" },
];

export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { material, setMaterial, optics, setOptics, resetOptics } = useGlassX();
  const [dark, setDark] = useState(true);
  const [opticsOpen, setOpticsOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
    }
  }, [dark]);

  return (
    <div className="min-h-dvh bg-[#fafafa] text-zinc-900 transition-colors dark:bg-[#09090b] dark:text-zinc-100">
      {/* Crisp shadcn-style Sticky Top Header */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-200/80 bg-[#fafafa]/85 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#09090b]/85">
        <div className="mx-auto flex h-14 w-full max-w-[1560px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="GlassX Logo"
                className="h-7 w-7 rounded-lg object-contain drop-shadow-[0_2px_8px_rgba(56,189,248,0.5)]"
              />
              <span className="text-sm font-bold">GlassX</span>
            </Link>

            <nav className="hidden items-center gap-5 text-[13px] font-medium md:flex">
              {[
                { href: "/", label: "Home" },
                { href: "/docs", label: "Docs" },
                { href: "/docs/components", label: "Components" },
                { href: "/docs/components/ai-elements", label: "AI Elements" },
                { href: "/docs/theming", label: "Theming" },
                { href: "/docs/changelog", label: "Changelog" },
              ].map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href ||
                      (link.href === "/docs/components" &&
                        pathname.startsWith("/docs/components") &&
                        pathname !== "/docs/components/ai-elements");
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "transition-colors",
                      active
                        ? "text-zinc-950 dark:text-white"
                        : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Search documentation pill */}
            <Link
              href="/docs/components"
              className="hidden h-8 w-56 items-center justify-between rounded-lg border border-zinc-200 bg-zinc-100/80 px-3 text-xs text-zinc-500 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:border-zinc-700 sm:flex"
            >
              <span className="flex items-center gap-2">
                <Search className="h-3.5 w-3.5" />
                Search documentation...
              </span>
              <kbd className="rounded border border-zinc-300 px-1.5 py-0.5 font-mono text-[10px] dark:border-zinc-700">
                ⌘K
              </kbd>
            </Link>

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle dark mode"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setOpticsOpen(true)}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-zinc-900 px-3 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Live Optics</span>
            </button>
          </div>
        </div>
      </header>

      {/* 3-Column Professional Docs Grid */}
      <div className="mx-auto grid w-full max-w-[1560px] grid-cols-1 gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[230px_minmax(0,1fr)] lg:px-8 xl:grid-cols-[230px_minmax(0,1fr)_230px]">
        {/* Left Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 max-h-[calc(100dvh-6rem)] space-y-6 overflow-y-auto border-r border-zinc-200/70 pr-4 dark:border-zinc-800/70">
            <div>
              <p className="mb-2 px-2.5 text-xs font-medium text-zinc-500 dark:text-zinc-500">
                Sections
              </p>
              <nav className="space-y-0.5">
                {SECTION_LINKS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "block rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors",
                        active
                          ? "bg-zinc-200/80 text-zinc-950 dark:bg-zinc-800/90 dark:text-white"
                          : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div>
              <p className="mb-2 px-2.5 text-xs font-medium text-zinc-500 dark:text-zinc-500">
                Components
              </p>
              <nav className="space-y-0.5">
                {INDIVIDUAL_COMPONENTS.filter((c) => c.group === "Components").map(
                  (comp) => {
                    const href = `/docs/components/${comp.slug}`;
                    const active = pathname === href;
                    return (
                      <Link
                        key={comp.slug}
                        href={href}
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors",
                          active
                            ? "bg-zinc-200/80 text-zinc-950 dark:bg-zinc-800/90 dark:text-white"
                            : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                        )}
                      >
                        <span className="truncate">{comp.name}</span>
                        {comp.isNew && (
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        )}
                      </Link>
                    );
                  }
                )}
              </nav>
            </div>

            <div>
              <p className="mb-2 px-2.5 text-xs font-medium text-zinc-500 dark:text-zinc-500">
                AI Elements
              </p>
              <nav className="space-y-0.5">
                {INDIVIDUAL_COMPONENTS.filter((c) => c.group === "AI Elements").map(
                  (comp) => {
                    const href = `/docs/components/${comp.slug}`;
                    const active = pathname === href;
                    return (
                      <Link
                        key={comp.slug}
                        href={href}
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors",
                          active
                            ? "bg-zinc-200/80 text-zinc-950 dark:bg-zinc-800/90 dark:text-white"
                            : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                        )}
                      >
                        <span className="truncate">{comp.name}</span>
                        {comp.isNew && (
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        )}
                      </Link>
                    );
                  }
                )}
              </nav>
            </div>
          </div>
        </aside>

        {/* Center Editorial Content */}
        <main className="min-w-0 max-w-4xl">{children}</main>

        {/* Right Sidebar: On This Page + Quick GlassX Optics Card */}
        <aside className="hidden xl:block">
          <div className="sticky top-20 space-y-6">
            <div className="space-y-2 text-xs">
              <p className="font-medium text-zinc-900 dark:text-zinc-200">
                On This Page
              </p>
              <ul className="space-y-1.5 text-zinc-500 dark:text-zinc-400">
                <li>
                  <a href="#overview" className="hover:text-zinc-900 dark:hover:text-white">
                    Overview
                  </a>
                </li>
                <li>
                  <a href="#preview" className="hover:text-zinc-900 dark:hover:text-white">
                    Live Preview
                  </a>
                </li>
                <li>
                  <a href="#installation" className="hover:text-zinc-900 dark:hover:text-white">
                    Installation
                  </a>
                </li>
                <li>
                  <a href="#usage" className="hover:text-zinc-900 dark:hover:text-white">
                    Usage & Code
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-100/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                Tune Liquid Glass Live
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                Adjust blur, frost, refraction, and specular light across all 74 GlassX components in real time.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {MATERIAL_LIST.slice(0, 3).map((m) => (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => setMaterial(m.value)}
                    className={cn(
                      "cursor-pointer rounded-md px-2 py-1 text-[11px] font-medium transition-colors",
                      material === m.value
                        ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                        : "bg-zinc-200/80 text-zinc-700 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                    )}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setOpticsOpen(true)}
                className="mt-3 w-full cursor-pointer rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
              >
                Open Optics Lab
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Slide-in Live Optics Drawer */}
      <GlassDrawer
        open={opticsOpen}
        onClose={() => setOpticsOpen(false)}
        title="Live Optics Lab"
        description="Real-time controls synced to every preview stage."
        footer={
          <GlassButton size="sm" variant="glass" onClick={resetOptics}>
            Reset Defaults
          </GlassButton>
        }
      >
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {MATERIAL_LIST.map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => setMaterial(m.value)}
                className={cn(
                  "cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-all",
                  material === m.value
                    ? "bg-sky-400/45 text-white ring-1 ring-white/60"
                    : "bg-white/15 text-[var(--gx-fg)] hover:bg-white/25"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          <GlassSlider
            label="Blur"
            min={0}
            max={36}
            step={1}
            suffix="px"
            value={optics.blur}
            onChange={(v) => setOptics({ blur: v })}
          />
          <GlassSlider
            label="Frost Tint"
            min={0}
            max={0.65}
            step={0.01}
            value={optics.frost}
            onChange={(v) => setOptics({ frost: v })}
          />
          <GlassSlider
            label="Refraction"
            min={0}
            max={40}
            step={1}
            value={optics.refraction}
            onChange={(v) => setOptics({ refraction: v })}
          />
          <GlassSlider
            label="Specular Light"
            min={0}
            max={0.9}
            step={0.02}
            value={optics.specular}
            onChange={(v) => setOptics({ specular: v })}
          />
          <GlassSlider
            label="Saturation"
            min={1}
            max={2.4}
            step={0.05}
            suffix="×"
            value={optics.saturation}
            onChange={(v) => setOptics({ saturation: v })}
          />
        </div>
      </GlassDrawer>
    </div>
  );
}
