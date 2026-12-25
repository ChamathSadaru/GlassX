"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Copy } from "lucide-react";

export default function DocsIntroPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyPage = async () => {
    try {
      await navigator.clipboard.writeText(
        "GlassX UI — 74 Liquid Glass components for React & Next.js. Docs: /docs"
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <article id="overview" className="space-y-8">
      {/* Page Header + Copy Page + Prev/Next arrows */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Introduction
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            GlassX is a set of 74 pure crystal Liquid Glass components for React &
            Next.js with live SVG refraction, Framer Motion spring physics, and
            centralized real-time optics. Open Source. Open Code.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopyPage}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-100/80 px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy Page"}
          </button>
          <Link
            href="/"
            aria-label="Back to Playground"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100/80 text-zinc-600 transition-colors hover:bg-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/docs/installation"
            aria-label="Next: Installation"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100/80 text-zinc-600 transition-colors hover:bg-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Editorial Prose */}
      <div className="space-y-5 text-[15px] leading-7 text-zinc-700 dark:text-zinc-300">
        <p className="font-semibold text-zinc-950 dark:text-white">
          One central optical engine. Every component synced in real time.
        </p>

        <p>
          Most frosted-glass UI kits hardcode static CSS blur values into each
          button or card. When you want deeper frost, sharper specular edges, or
          higher refraction across your app, you end up hunting through dozens
          of files.
        </p>

        <p>
          GlassX solves this with a single <code>GlassXProvider</code> and a
          shared SVG convex-bezel filter registry. It is built around five core
          principles:
        </p>

        <ul className="list-disc space-y-2.5 pl-5 text-sm leading-6">
          <li>
            <strong className="text-zinc-950 dark:text-white">Open Code:</strong>{" "}
            Every component lives in your project as clean TypeScript + Tailwind
            v4 TSX.
          </li>
          <li>
            <strong className="text-zinc-950 dark:text-white">Unified Live Optics:</strong>{" "}
            Adjust blur, frost, refraction, bezel, specular light, or dispersion
            once and all 74 components respond instantly.
          </li>
          <li>
            <strong className="text-zinc-950 dark:text-white">GPU-First 120fps Motion:</strong>{" "}
            Powered by Framer Motion (<code>motion</code> v12) with cached 160px
            displacement maps and compositor-only springs.
          </li>
          <li>
            <strong className="text-zinc-950 dark:text-white">Pure Crystal Aesthetic:</strong>{" "}
            45° diagonal cut-crystal rims, full-rounded pill controls, and zero
            muddy opaque fills.
          </li>
          <li>
            <strong className="text-zinc-950 dark:text-white">Cross-Browser Fallbacks:</strong>{" "}
            Live SVG refraction in Chromium, with automatic contrast-guarded
            crystal frost in Safari and Firefox.
          </li>
        </ul>
      </div>

      {/* Quick Code Block */}
      <section id="usage" className="space-y-3 pt-2">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
          Quick Setup
        </h2>
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 text-zinc-100 dark:border-zinc-800">
          <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2 text-xs text-zinc-400">
            <span>src/app/layout.tsx</span>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
{`import { GlassXProvider } from "@/lib/glassx";
import { GlassPageScrollbar } from "@/components/glassx";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <GlassXProvider defaultMaterial="ios-clear">
          {children}
          <GlassPageScrollbar />
        </GlassXProvider>
      </body>
    </html>
  );
}`}
          </pre>
        </div>
      </section>
    </article>
  );
}
