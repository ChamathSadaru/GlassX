"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Copy, Sparkles } from "lucide-react";
import {
  GlassAutoSkeleton,
  GlassProductCard,
  GlassProfileCard,
  GlassSwitch,
} from "@/components/glassx";

export default function AutoSkeletonDocsPage() {
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const snippet = `import { GlassCard, GlassAutoSkeleton } from "@/components/glassx";

// Method 1: Pass loading prop directly to any GlassCard or GlassSurface
export function CardExample({ isLoading }: { isLoading: boolean }) {
  return (
    <GlassCard loading={isLoading}>
      <h3>GlassX Air Pro</h3>
      <p>Automatically morphs into an exact 1:1 Liquid Glass skeleton.</p>
    </GlassCard>
  );
}

// Method 2: Wrap ANY component tree with GlassAutoSkeleton
export function TreeExample({ isLoading }: { isLoading: boolean }) {
  return (
    <GlassAutoSkeleton loading={isLoading}>
      <GlassProductCard />
    </GlassAutoSkeleton>
  );
}

// Method 3: Plain CSS class on any container
<div className={isLoading ? "gx-loading" : ""}>...</div>`;

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <article id="overview" className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-400">
            <Sparkles className="h-3 w-3" />
            GlassX Exclusive Feature
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Auto Liquid Glass Skeleton
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Never hand-craft separate skeleton screens again. Add{" "}
            <code>loading={"{true}"}</code> to any <code>GlassCard</code>,{" "}
            <code>GlassSurface</code>, or <code>GlassAutoSkeleton</code> wrapper
            (or class <code>gx-loading</code>) and every nested heading, paragraph,
            button, input, and badge automatically turns into an exact 1:1
            shimmering Liquid Glass skeleton with zero layout shift.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={copySnippet}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-100/80 px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy Code"}
          </button>
          <Link
            href="/docs/theming"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100/80 text-zinc-600 hover:bg-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/docs/changelog"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100/80 text-zinc-600 hover:bg-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Live Interactive Preview Stage */}
      <section
        id="preview"
        className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-100/80 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/70">
          <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
            Interactive 1:1 Auto Skeleton Demo
          </span>
          <GlassSwitch
            checked={loading}
            onCheckedChange={setLoading}
            label={loading ? "Loading: ON" : "Loading: OFF"}
          />
        </div>

        <div
          className="relative p-6 sm:p-8"
          style={{
            backgroundImage: "url('/wallpapers/alpine-peaks.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-slate-950/35"
          />
          <GlassAutoSkeleton
            loading={loading}
            className="relative z-10 grid grid-cols-1 gap-5 text-white md:grid-cols-2"
          >
            <GlassProductCard />
            <GlassProfileCard />
          </GlassAutoSkeleton>
        </div>
      </section>

      {/* Usage Code */}
      <section id="usage" className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
          3 Ways to Use Auto Skeleton
        </h2>
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 text-zinc-100 dark:border-zinc-800">
          <div className="border-b border-zinc-800 px-4 py-2 text-xs text-zinc-400">
            auto-skeleton-demo.tsx
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
            {snippet}
          </pre>
        </div>
      </section>
    </article>
  );
}
