"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Heart, ShoppingBag, Sparkles, Star, TrendingUp, Zap } from "lucide-react";
import { GlassCard } from "./glass-card";
import { GlassAvatar } from "./glass-display";
import { CrystalLensButton } from "./glass-signature-buttons";
import { MorphActionButton } from "./glass-creative-buttons";

/**
 * 1. GlassStatCard — Sleek KPI metric card with liquid sparkline bars & glowing trend pill.
 */
export function GlassStatCard() {
  const bars = [38, 52, 46, 68, 62, 84, 78, 96];

  return (
    <GlassCard tilt maxTilt={6}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[var(--gx-fg-muted)]">
            Active GlassX Installs
          </p>
          <p className="mt-1.5 text-3xl font-bold tracking-tight text-[var(--gx-fg)]">
            48.9K
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 ring-1 ring-inset ring-emerald-300/35">
          <TrendingUp className="h-3 w-3" />
          +24.8%
        </span>
      </div>

      {/* Liquid glass sparkline bars */}
      <div className="mt-5 flex h-14 items-end gap-2">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-full bg-gradient-to-t from-white/20 to-white/65 transition-all duration-300 hover:to-sky-300"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </GlassCard>
  );
}

/**
 * 2. GlassProfileCard — Creator profile card with verified crystal avatar & morph follow CTA.
 */
export function GlassProfileCard({ onFollow }: { onFollow?: () => void }) {
  return (
    <GlassCard tilt maxTilt={6}>
      <div className="flex items-center gap-3.5">
        <GlassAvatar
          initials="CZ"
          online
          gradient="linear-gradient(135deg, #38bdf8, #818cf8, #f472b6)"
          className="h-14 w-14 text-base"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate text-base font-bold text-[var(--gx-fg)]">
              ChamathZ
            </h3>
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-sky-400 text-white">
              <Check className="h-2.5 w-2.5 stroke-[3]" />
            </span>
          </div>
          <p className="truncate text-xs text-[var(--gx-fg-muted)]">
            Creator of GlassX UI
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-white/15 bg-white/[0.06] p-2.5 text-center">
        <div>
          <p className="text-sm font-bold text-[var(--gx-fg)]">39</p>
          <p className="text-[10px] text-[var(--gx-fg-muted)]">Components</p>
        </div>
        <div>
          <p className="text-sm font-bold text-[var(--gx-fg)]">120fps</p>
          <p className="text-[10px] text-[var(--gx-fg-muted)]">Motion</p>
        </div>
        <div>
          <p className="text-sm font-bold text-[var(--gx-fg)]">MIT</p>
          <p className="text-[10px] text-[var(--gx-fg-muted)]">Open</p>
        </div>
      </div>

      <div className="mt-4 flex justify-center">
        <MorphActionButton
          label="Follow Creator"
          successLabel="Following"
          icon={<Sparkles className="h-4 w-4" />}
          durationMs={1400}
          onComplete={onFollow}
        />
      </div>
    </GlassCard>
  );
}

/**
 * 3. GlassPricingCard — Highlighted Pro tier pure glass card with aurora glow.
 */
export function GlassPricingCard({ onSelect }: { onSelect?: () => void }) {
  const perks = [
    "All 39+ Liquid Glass components",
    "Live SVG convex-bezel refraction",
    "Framer Motion spring physics",
    "Dark & Light crystal themes",
  ];

  return (
    <GlassCard tilt maxTilt={5}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold text-[var(--gx-fg)]">
          <Zap className="h-3 w-3 text-amber-300" />
          GlassX Pro
        </span>
        <span className="text-xs text-[var(--gx-fg-muted)]">Lifetime</span>
      </div>

      <div className="mt-4 flex items-baseline gap-1">
        <span className="text-4xl font-bold tracking-tight text-[var(--gx-fg)]">
          Free
        </span>
        <span className="text-xs text-[var(--gx-fg-muted)]">/ open-source</span>
      </div>

      <ul className="mt-4 space-y-2 text-xs text-[var(--gx-fg-muted)]">
        {perks.map((p) => (
          <li key={p} className="flex items-center gap-2">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/20 text-[var(--gx-fg)]">
              <Check className="h-2.5 w-2.5 stroke-[3]" />
            </span>
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex justify-center">
        <CrystalLensButton onClick={onSelect} className="h-11 w-full px-6 text-sm">
          Get GlassX
        </CrystalLensButton>
      </div>
    </GlassCard>
  );
}

/**
 * 4. GlassFeatureCard — Minimal interactive feature spotlight glass card.
 */
export function GlassFeatureCard({
  title = "Zero-Lag Liquid Optics",
  description = "GPU-composited springs, cached displacement maps, and 45° diagonal crystal rims synced to one provider.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <GlassCard tilt maxTilt={6}>
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-[var(--gx-fg)] ring-1 ring-inset ring-white/40">
          <Sparkles className="h-5 w-5" />
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12 text-[var(--gx-fg-muted)]">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <h3 className="mt-4 text-base font-semibold text-[var(--gx-fg)]">
        {title}
      </h3>
      <p className="mt-1.5 text-xs leading-relaxed text-[var(--gx-fg-muted)]">
        {description}
      </p>
    </GlassCard>
  );
}

/**
 * 5. GlassProductCard — E-commerce Liquid Glass Product Card with finish swatches,
 *    favorite toggle, star rating pill, and MorphActionButton "Add to Cart".
 */
export function GlassProductCard({
  onAddToCart,
}: {
  onAddToCart?: (finish: string) => void;
}) {
  const finishes = [
    { name: "Glacier Blue", bg: "linear-gradient(135deg, #38bdf8, #818cf8)" },
    { name: "Aurora Pink", bg: "linear-gradient(135deg, #f472b6, #fb923c)" },
    { name: "Emerald Mist", bg: "linear-gradient(135deg, #34d399, #06b6d4)" },
  ];
  const [finishIdx, setFinishIdx] = useState(0);
  const [liked, setLiked] = useState(false);

  return (
    <GlassCard tilt maxTilt={5}>
      {/* Product visual showcase */}
      <div
        className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl ring-1 ring-inset ring-white/30"
        style={{ background: finishes[finishIdx].bg }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.45),transparent_60%)]"
        />
        <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/25 text-white shadow-xl ring-1 ring-inset ring-white/50 backdrop-blur-md">
          <Sparkles className="h-8 w-8" />
        </span>

        {/* Top badges */}
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/25 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
          <Star className="h-3 w-3 fill-amber-300 text-amber-300" />
          4.9
        </span>
        <button
          type="button"
          aria-label="Favorite product"
          onClick={() => setLiked((v) => !v)}
          className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-md transition-transform hover:scale-110"
        >
          <Heart
            className={
              liked ? "h-4 w-4 fill-pink-400 text-pink-400" : "h-4 w-4"
            }
          />
        </button>
      </div>

      {/* Product info */}
      <div className="mt-4 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-[var(--gx-fg)]">
            GlassX Air Pro
          </h3>
          <p className="text-xs text-[var(--gx-fg-muted)]">
            {finishes[finishIdx].name} Edition
          </p>
        </div>
        <span className="text-lg font-bold tracking-tight text-[var(--gx-fg)]">
          $299
        </span>
      </div>

      {/* Finish swatches + Add to Cart MorphActionButton */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {finishes.map((f, i) => (
            <button
              key={f.name}
              type="button"
              title={f.name}
              aria-label={`Select ${f.name}`}
              onClick={() => setFinishIdx(i)}
              className={`h-6 w-6 cursor-pointer rounded-full transition-transform ${
                i === finishIdx
                  ? "scale-110 ring-2 ring-white"
                  : "opacity-75 hover:scale-105 hover:opacity-100"
              }`}
              style={{ background: f.bg }}
            />
          ))}
        </div>

        <MorphActionButton
          label="Add to Cart"
          successLabel="Added!"
          icon={<ShoppingBag className="h-4 w-4" />}
          durationMs={1200}
          onComplete={() => onAddToCart?.(finishes[finishIdx].name)}
        />
      </div>
    </GlassCard>
  );
}
