"use client";

import React, { useId } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface } from "./glass-surface";

export interface GlassSegmentOption {
  value: string;
  label: React.ReactNode;
}

export interface GlassSegmentedProps {
  options: GlassSegmentOption[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

export function GlassSegmented({
  options,
  value,
  onValueChange,
  className,
}: GlassSegmentedProps) {
  const layoutId = useId();
  const { reducedMotion } = useGlassX();

  return (
    <GlassSurface
      radius={999}
      specularFollow={false}
      className={cn("inline-flex", className)}
      contentClassName="flex items-center gap-1 p-1"
      role="radiogroup"
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onValueChange(opt.value)}
            className={cn(
              "relative cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[var(--gx-accent)]",
              selected
                ? "text-[var(--gx-fg)]"
                : "text-[var(--gx-fg-muted)] hover:text-[var(--gx-fg)]"
            )}
          >
            {selected && (
              <motion.span
                layoutId={`gx-seg-pill-${layoutId}`}
                transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill}
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.22) 100%)",
                  boxShadow:
                    "0 4px 12px -4px rgba(0,0,0,0.18), inset 0 1px 0.5px rgba(255,255,255,0.8)",
                }}
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </GlassSurface>
  );
}
