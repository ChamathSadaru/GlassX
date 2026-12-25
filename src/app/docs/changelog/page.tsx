"use client";

import React from "react";

const RELEASES = [
  {
    version: "v1.8",
    title: "shadcn-style 3-Column Documentation Site",
    notes: "Added crisp dark/light minimal documentation chrome with framed Liquid Glass preview stages, View Code toggles, and pnpm/npm/yarn/bun CLI tabs.",
  },
  {
    version: "v1.7",
    title: "Pure Glass Avatars, Switches, TimePicker, StepForm & Dropzone",
    notes: "Converted GlassAvatar, GlassSwitch, and GlassButton to pure translucent crystal glass; added GlassTimePicker, 3-step GlassStepForm, and GlassDropzone.",
  },
  {
    version: "v1.6",
    title: "Liquid Glass Graphs, Product Card & SVG Spinners",
    notes: "Added GlassAreaChart, GlassDonutChart, GlassProductCard, and luminous SVG GlassSpinner.",
  },
  {
    version: "v1.5",
    title: "GlassX AI Elements Suite",
    notes: "Added GlassChat, GlassModelSelector, GlassReasoning, GlassAgentPlan, GlassFileTree, and GlassTerminal.",
  },
  {
    version: "v1.0",
    title: "GlassX Core Optical Engine",
    notes: "Initial release with cached displacement maps, shared SVG filter registry, Framer Motion springs, and Live Optics Lab.",
  },
];

export default function ChangelogPage() {
  return (
    <article id="overview" className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
          Changelog
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Latest updates and milestones for GlassX UI.
        </p>
      </div>

      <div className="space-y-4">
        {RELEASES.map((rel) => (
          <div
            key={rel.version}
            className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800"
          >
            <div className="flex items-center gap-2.5">
              <span className="rounded-md bg-zinc-200 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
                {rel.version}
              </span>
              <h2 className="text-sm font-semibold text-zinc-950 dark:text-white">
                {rel.title}
              </h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {rel.notes}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}
