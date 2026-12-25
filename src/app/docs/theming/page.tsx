"use client";

import React from "react";
import { useGlassX, type GlassMaterial } from "@/lib/glassx";
import { cn } from "@/lib/utils";

const PRESETS: { id: GlassMaterial; label: string; desc: string }[] = [
  { id: "ios-clear", label: "iOS Clear", desc: "Balanced optical clarity & crisp rim" },
  { id: "macos-frosted", label: "macOS Frosted", desc: "Higher blur & soft milky tint" },
  { id: "obsidian", label: "Obsidian", desc: "Deeper frost for high-contrast UI" },
  { id: "aurora", label: "Aurora", desc: "High saturation + chromatic dispersion" },
  { id: "clear", label: "Crystal Clear", desc: "Minimal blur, pure curved rim lens" },
];

export default function ThemingPage() {
  const { material, setMaterial, optics } = useGlassX();

  return (
    <article id="overview" className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
          Theming
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Customize colors via CSS variables in <code>globals.css</code> and optical
          physics via <code>GlassXProvider</code>.
        </p>
      </div>

      <section id="preview" className="space-y-3">
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
          Material Presets
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PRESETS.map((p) => {
            const active = material === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setMaterial(p.id)}
                className={cn(
                  "cursor-pointer rounded-xl border p-4 text-left transition-colors",
                  active
                    ? "border-zinc-950 bg-zinc-100 dark:border-white dark:bg-zinc-900"
                    : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700"
                )}
              >
                <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                  {p.label}
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {p.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <section id="usage" className="space-y-3">
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
          Active Provider Configuration
        </h2>
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 text-zinc-100 dark:border-zinc-800">
          <div className="border-b border-zinc-800 px-4 py-2 text-xs text-zinc-400">
            GlassXProvider
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
{`<GlassXProvider
  defaultMaterial="${material}"
  defaultOptics={{
    blur: ${optics.blur},
    frost: ${optics.frost.toFixed(2)},
    refraction: ${optics.refraction},
    bezel: ${optics.bezel},
    specular: ${optics.specular.toFixed(2)},
    dispersion: ${optics.dispersion.toFixed(2)},
    saturation: ${optics.saturation.toFixed(2)},
  }}
>
  {children}
</GlassXProvider>`}
          </pre>
        </div>
      </section>
    </article>
  );
}
