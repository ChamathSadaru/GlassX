"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Terminal } from "lucide-react";

export default function InstallationPage() {
  const [copied, setCopied] = useState(false);
  const cmd = "npm install motion lucide-react clsx tailwind-merge";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <article id="overview" className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
          Installation
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          How to install dependencies and structure your Next.js or React app for GlassX.
        </p>
      </div>

      <section id="installation" className="space-y-4">
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
          1. Install required packages
        </h2>
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 text-zinc-100 dark:border-zinc-800">
          <div className="flex items-center justify-between border-b border-zinc-800 px-3.5 py-2 text-xs text-zinc-400">
            <span className="flex items-center gap-2">
              <Terminal className="h-3.5 w-3.5" />
              terminal
            </span>
            <button
              type="button"
              onClick={copy}
              className="cursor-pointer rounded p-1 hover:bg-zinc-800 hover:text-white"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs">{cmd}</pre>
        </div>
      </section>

      <section id="usage" className="space-y-4">
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
          2. Add GlassXProvider to your root layout
        </h2>
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 text-zinc-100 dark:border-zinc-800">
          <div className="border-b border-zinc-800 px-4 py-2 text-xs text-zinc-400">
            src/app/layout.tsx
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
{`import { GlassXProvider } from "@/lib/glassx";
import { GlassPageScrollbar } from "@/components/glassx";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <GlassXProvider defaultMaterial="ios-clear">
      {children}
      <GlassPageScrollbar />
    </GlassXProvider>
  );
}`}
          </pre>
        </div>
      </section>

      <div className="pt-2">
        <Link
          href="/docs/theming"
          className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
        >
          Next: Theming & Optics
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
