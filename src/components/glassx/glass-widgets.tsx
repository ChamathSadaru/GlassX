"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform } from "motion/react";
import {
  AudioLines,
  Pause,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  Send,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface } from "./glass-surface";

/**
 * 1. LiquidDottedSlider — Translucent glass pill slider with dot ticks & glowing vertical thumb.
 */
export interface LiquidDottedSliderProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  displayValue?: string;
  className?: string;
}

export function LiquidDottedSlider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  displayValue,
  className,
}: LiquidDottedSliderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  const smoothPct = useSpring(Math.max(14, pct), GLASS_SPRINGS.liquid);
  const fillWidth = useTransform(smoothPct, (v) => `${v}%`);

  useEffect(() => {
    smoothPct.set(Math.max(14, pct));
  }, [pct, smoothPct]);

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = (clientX - rect.left) / rect.width;
    const next = Math.round(min + Math.max(0, Math.min(1, ratio)) * (max - min));
    onChange(next);
  };

  return (
    <GlassSurface
      ref={trackRef}
      radius={999}
      className={cn("h-13 w-full cursor-ew-resize select-none touch-none overflow-hidden", className)}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging.current) updateFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        dragging.current = false;
        e.currentTarget.releasePointerCapture(e.pointerId);
      }}
      role="slider"
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
    >
      {/* Active liquid spring glass fill */}
      <motion.div
        className="pointer-events-none absolute inset-y-0 left-0 rounded-full"
        style={{
          width: fillWidth,
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.28) 100%)",
          boxShadow:
            "inset 0 0 0 1px rgba(255,255,255,0.45), 6px 0 20px rgba(255,255,255,0.18)",
        }}
      >
        {/* Glowing vertical glass handle indicator */}
        <span className="absolute right-3 top-1/2 h-4 w-[2.5px] -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.95)]" />
      </motion.div>

      {/* Dot scale + left/right labels */}
      <div className="pointer-events-none relative z-10 flex h-full items-center justify-between px-5 text-sm font-medium text-[var(--gx-fg)]">
        <span>{label}</span>
        <div className="hidden items-center gap-3 opacity-45 sm:flex">
          {Array.from({ length: 7 }).map((_, i) => (
            <span key={i} className="h-1 w-1 rounded-full bg-current" />
          ))}
        </div>
        <span className="tabular-nums">{displayValue ?? value}</span>
      </div>
    </GlassSurface>
  );
}

/**
 * 2. LiquidPlayCluster — Connected 3-orb liquid glass media cluster (-10s • Play • +10s).
 */
export interface LiquidPlayClusterProps {
  playing: boolean;
  onTogglePlay: () => void;
  onRewind?: () => void;
  onForward?: () => void;
  className?: string;
}

export function LiquidPlayCluster({
  playing,
  onTogglePlay,
  onRewind,
  onForward,
  className,
}: LiquidPlayClusterProps) {
  const { reducedMotion } = useGlassX();

  return (
    <GlassSurface
      radius={999}
      className={cn("inline-flex", className)}
      contentClassName="flex items-center gap-2 p-1.5"
    >
      <motion.button
        type="button"
        aria-label="Rewind 10 seconds"
        onClick={onRewind}
        whileHover={reducedMotion ? undefined : { scale: 1.08 }}
        whileTap={reducedMotion ? undefined : { scale: 0.9 }}
        transition={GLASS_SPRINGS.press}
        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white/12 text-[var(--gx-fg)] ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/22"
      >
        <RotateCcw className="h-4 w-4" />
      </motion.button>

      <motion.button
        type="button"
        aria-label={playing ? "Pause" : "Play"}
        onClick={onTogglePlay}
        whileHover={reducedMotion ? undefined : { scale: 1.08 }}
        whileTap={reducedMotion ? undefined : { scale: 0.92 }}
        transition={GLASS_SPRINGS.press}
        className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-white/92 text-slate-900 shadow-[0_6px_22px_-4px_rgba(255,255,255,0.65)] transition-colors hover:bg-white"
      >
        {playing ? (
          <Pause className="h-5 w-5" />
        ) : (
          <Play className="h-5 w-5 translate-x-0.5" />
        )}
      </motion.button>

      <motion.button
        type="button"
        aria-label="Forward 10 seconds"
        onClick={onForward}
        whileHover={reducedMotion ? undefined : { scale: 1.08 }}
        whileTap={reducedMotion ? undefined : { scale: 0.9 }}
        transition={GLASS_SPRINGS.press}
        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white/12 text-[var(--gx-fg)] ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/22"
      >
        <RotateCw className="h-4 w-4" />
      </motion.button>
    </GlassSurface>
  );
}

/**
 * 3. GlassPromptBar — HorizonX-inspired AI prompt capsule (+ How can I help? ||| + send orb + ×).
 */
export interface GlassPromptBarProps {
  placeholder?: string;
  onSubmit?: (text: string) => void;
  className?: string;
}

export function GlassPromptBar({
  placeholder = "How can I help?",
  onSubmit,
  className,
}: GlassPromptBarProps) {
  const [text, setText] = useState("");
  const { reducedMotion } = useGlassX();

  const handleSend = () => {
    if (!text.trim()) return;
    onSubmit?.(text.trim());
    setText("");
  };

  return (
    <div className={cn("flex w-full items-center gap-2.5", className)}>
      {/* Iridescent send orb pill */}
      <GlassSurface radius={999} className="shrink-0" contentClassName="p-1.5">
        <motion.button
          type="button"
          aria-label="Send prompt"
          onClick={handleSend}
          whileHover={reducedMotion ? undefined : { scale: 1.08 }}
          whileTap={reducedMotion ? undefined : { scale: 0.92 }}
          transition={GLASS_SPRINGS.press}
          className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-white"
        >
          <span
            aria-hidden="true"
            className="gx-prism-ring pointer-events-none absolute -inset-[2px] rounded-full opacity-90 blur-[3px]"
          />
          <span
            aria-hidden="true"
            className="gx-prism-ring pointer-events-none absolute -inset-[1.5px] rounded-full"
          />
          <span className="relative z-10 flex h-full w-full items-center justify-center rounded-full bg-white/25 backdrop-blur-md">
            <Send className="h-4 w-4" />
          </span>
        </motion.button>
      </GlassSurface>

      {/* Main glass prompt input */}
      <GlassSurface
        radius={999}
        className="flex-1"
        contentClassName="flex h-13 items-center gap-3 px-4"
      >
        <Plus className="h-4 w-4 shrink-0 text-[var(--gx-fg-muted)]" />
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-[var(--gx-fg)] placeholder:text-[var(--gx-fg-subtle)] outline-none"
        />
        <AudioLines className="h-4 w-4 shrink-0 text-[var(--gx-fg-muted)]" />
      </GlassSurface>

      {/* Clear button orb */}
      <GlassSurface radius={999} className="h-13 w-13 shrink-0">
        <motion.button
          type="button"
          aria-label="Clear prompt"
          onClick={() => setText("")}
          whileHover={reducedMotion ? undefined : { scale: 1.08 }}
          whileTap={reducedMotion ? undefined : { scale: 0.9 }}
          transition={GLASS_SPRINGS.press}
          className="flex h-full w-full cursor-pointer items-center justify-center rounded-full text-[var(--gx-fg-muted)] transition-colors hover:text-[var(--gx-fg)]"
        >
          <X className="h-4 w-4" />
        </motion.button>
      </GlassSurface>
    </div>
  );
}

/**
 * 4. GlassScheduleCard — Translucent glass agenda widget with animated circular progress ring.
 */
export function GlassScheduleCard({ className }: { className?: string }) {
  const events = [
    { title: "Design Review", time: "12:00 – 13:30" },
    { title: "GlassX Optics Sync", time: "15:00 – 16:00" },
    { title: "Release Prep", time: "19:30" },
  ];

  return (
    <GlassSurface radius={30} refract className={className} contentClassName="p-5">
      <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
        {/* Left date + progress ring */}
        <div className="flex items-center justify-between gap-4 sm:col-span-4 sm:flex-col sm:items-start">
          <div>
            <p className="text-sm font-medium text-[var(--gx-fg-muted)]">Mon</p>
            <p className="text-4xl font-bold leading-none tracking-tight text-[var(--gx-fg)]">
              19
            </p>
            <p className="mt-1.5 text-xs text-[var(--gx-fg-subtle)]">in 15 min</p>
          </div>

          {/* Neon green glass ring */}
          <div className="relative flex h-14 w-14 items-center justify-center">
            <svg className="h-14 w-14 -rotate-90" viewBox="0 0 56 56">
              <circle
                cx="28"
                cy="28"
                r="22"
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="5"
              />
              <circle
                cx="28"
                cy="28"
                r="22"
                fill="none"
                stroke="#4ade80"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 22}
                strokeDashoffset={2 * Math.PI * 22 * 0.25}
                style={{ filter: "drop-shadow(0 0 6px rgba(74,222,128,0.65))" }}
              />
            </svg>
            <span className="absolute text-xs font-semibold tabular-nums text-[var(--gx-fg)]">
              75
            </span>
          </div>
        </div>

        {/* Right nested luminous glass pills */}
        <div className="space-y-2.5 sm:col-span-8">
          {events.map((ev) => (
            <div
              key={ev.title}
              className="rounded-2xl border border-white/25 bg-white/10 px-4 py-2.5 transition-colors hover:bg-white/18"
              style={{
                boxShadow: "inset 0 1px 0.5px rgba(255,255,255,0.4)",
              }}
            >
              <p className="text-sm font-medium text-[var(--gx-fg)]">{ev.title}</p>
              <p className="text-xs text-[var(--gx-fg-muted)]">{ev.time}</p>
            </div>
          ))}
        </div>
      </div>
    </GlassSurface>
  );
}
