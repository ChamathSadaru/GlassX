"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface GlassSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  showValue?: boolean;
  suffix?: string;
  className?: string;
}

export function GlassSlider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  showValue = true,
  suffix = "",
  className,
}: GlassSliderProps) {
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));

  return (
    <div className={cn("w-full space-y-2", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="text-[var(--gx-fg-muted)]">{label}</span>
          {showValue && (
            <span className="tabular-nums text-[var(--gx-fg)]">
              {Number.isInteger(step) ? value : value.toFixed(2)}
              {suffix}
            </span>
          )}
        </div>
      )}
      <div className="relative flex items-center">
        <div className="pointer-events-none absolute inset-x-0 h-[5px] overflow-hidden rounded-full bg-black/15 dark:bg-white/15">
          <div
            className="h-full rounded-full transition-[width] duration-75"
            style={{
              width: `${pct}%`,
              background:
                "linear-gradient(90deg, color-mix(in srgb, var(--gx-accent) 70%, white 30%) 0%, var(--gx-accent) 100%)",
              boxShadow: "0 0 12px var(--gx-accent-glow)",
            }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="gx-range relative z-10 h-6 w-full"
          aria-label={label}
        />
      </div>
    </div>
  );
}
