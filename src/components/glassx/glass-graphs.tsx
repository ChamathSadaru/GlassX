"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { TrendingUp } from "lucide-react";
import { GLASS_SPRINGS } from "@/lib/glassx";
import { GlassSurface } from "./glass-surface";

/**
 * 1. GlassAreaChart — Smooth curved Liquid Glass Area/Line graph with interactive hover points.
 */
export function GlassAreaChart() {
  const points = [
    { label: "Jan", value: 34 },
    { label: "Feb", value: 52 },
    { label: "Mar", value: 46 },
    { label: "Apr", value: 74 },
    { label: "May", value: 68 },
    { label: "Jun", value: 88 },
    { label: "Jul", value: 94 },
  ];
  const [active, setActive] = useState(6);

  const w = 320;
  const h = 120;
  const padX = 14;
  const padY = 14;

  const coords = points.map((p, i) => ({
    x: padX + (i / (points.length - 1)) * (w - padX * 2),
    y: h - padY - (p.value / 100) * (h - padY * 2),
    ...p,
  }));

  // Smooth cubic bezier path
  const linePath = coords.reduce((acc, pt, i, arr) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = arr[i - 1];
    const cx = (prev.x + pt.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
  }, "");

  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${h} L ${coords[0].x} ${h} Z`;

  return (
    <GlassSurface radius={26} specularFollow={false} contentClassName="p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-[var(--gx-fg-muted)]">
            Liquid Growth Curve
          </p>
          <p className="mt-0.5 text-2xl font-bold tabular-nums text-[var(--gx-fg)]">
            {coords[active].value}K
            <span className="ml-2 text-xs font-normal text-[var(--gx-fg-muted)]">
              {coords[active].label}
            </span>
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 ring-1 ring-inset ring-emerald-300/35">
          <TrendingUp className="h-3 w-3" />
          +38%
        </span>
      </div>

      <div className="mt-4">
        <svg viewBox={`0 0 ${w} ${h}`} className="h-32 w-full overflow-visible">
          <defs>
            <linearGradient id="gx-area-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
              <stop offset="65%" stopColor="#818cf8" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="gx-line-stroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
          </defs>

          <path d={areaPath} fill="url(#gx-area-fill)" />
          <motion.path
            d={linePath}
            fill="none"
            stroke="url(#gx-line-stroke)"
            strokeWidth="2.8"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ filter: "drop-shadow(0 0 8px rgba(56,189,248,0.65))" }}
          />

          {coords.map((pt, i) => {
            const isSel = i === active;
            return (
              <g
                key={pt.label}
                className="cursor-pointer"
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isSel ? 5.5 : 3}
                  fill={isSel ? "#ffffff" : "rgba(255,255,255,0.65)"}
                  stroke={isSel ? "#38bdf8" : "transparent"}
                  strokeWidth="2.5"
                  style={
                    isSel
                      ? { filter: "drop-shadow(0 0 8px rgba(255,255,255,0.95))" }
                      : undefined
                  }
                />
              </g>
            );
          })}
        </svg>

        <div className="mt-1 flex justify-between px-2 text-[10px] font-medium text-[var(--gx-fg-muted)]">
          {points.map((p, i) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setActive(i)}
              className={
                i === active
                  ? "cursor-pointer font-bold text-[var(--gx-fg)]"
                  : "cursor-pointer opacity-70 hover:opacity-100"
              }
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </GlassSurface>
  );
}

/**
 * 2. GlassDonutChart — Animated Liquid Glass Donut Ring Graph with interactive legend.
 */
export function GlassDonutChart() {
  const segments = [
    { label: "Components", pct: 46, color: "#38bdf8" },
    { label: "AI Elements", pct: 32, color: "#a78bfa" },
    { label: "Optics Core", pct: 22, color: "#4ade80" },
  ];
  const [selected, setSelected] = useState(0);

  const r = 42;
  const circ = 2 * Math.PI * r;
  let offsetAcc = 0;

  return (
    <GlassSurface radius={26} specularFollow={false} contentClassName="p-5">
      <p className="text-xs font-medium text-[var(--gx-fg-muted)]">
        Library Breakdown
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
          <svg viewBox="0 0 108 108" className="h-28 w-28 -rotate-90">
            <circle
              cx="54"
              cy="54"
              r={r}
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="10"
            />
            {segments.map((seg, i) => {
              const segLen = (seg.pct / 100) * circ;
              const dashOffset = -offsetAcc;
              offsetAcc += segLen;
              const isSel = i === selected;

              return (
                <motion.circle
                  key={seg.label}
                  cx="54"
                  cy="54"
                  r={r}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={isSel ? 12 : 9}
                  strokeLinecap="round"
                  strokeDasharray={`${segLen - 6} ${circ}`}
                  strokeDashoffset={dashOffset}
                  transition={GLASS_SPRINGS.press}
                  onMouseEnter={() => setSelected(i)}
                  className="cursor-pointer"
                  style={{
                    filter: isSel
                      ? `drop-shadow(0 0 8px ${seg.color})`
                      : undefined,
                  }}
                />
              );
            })}
          </svg>
          <div className="pointer-events-none absolute text-center">
            <p className="text-lg font-bold tabular-nums text-[var(--gx-fg)]">
              {segments[selected].pct}%
            </p>
            <p className="text-[9px] font-medium text-[var(--gx-fg-muted)]">
              {segments[selected].label}
            </p>
          </div>
        </div>

        <div className="flex-1 space-y-2">
          {segments.map((seg, i) => {
            const isSel = i === selected;
            return (
              <button
                key={seg.label}
                type="button"
                onMouseEnter={() => setSelected(i)}
                onClick={() => setSelected(i)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-full px-3 py-1.5 text-xs transition-colors ${
                  isSel ? "bg-white/20 font-semibold" : "hover:bg-white/10"
                }`}
              >
                <span className="flex items-center gap-2 text-[var(--gx-fg)]">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: seg.color,
                      boxShadow: `0 0 8px ${seg.color}`,
                    }}
                  />
                  {seg.label}
                </span>
                <span className="tabular-nums text-[var(--gx-fg-muted)]">
                  {seg.pct}%
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </GlassSurface>
  );
}
