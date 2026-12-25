"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";

export interface GlassSwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * Pure Liquid Glass Switch — translucent crystal glass capsule track + luminous glass orb thumb.
 * Synced to Live Optics Lab.
 */
export function GlassSwitch({
  checked,
  onCheckedChange,
  label,
  disabled = false,
  className,
}: GlassSwitchProps) {
  const { optics, reducedMotion } = useGlassX();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "inline-flex cursor-pointer items-center gap-3 outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      <span
        className="relative inline-flex h-7 w-13 shrink-0 items-center rounded-full p-0.5 transition-all duration-300"
        style={{
          backgroundColor: checked
            ? "rgba(56, 152, 255, 0.36)"
            : `rgb(var(--gx-surface-tint) / ${Math.max(0.12, optics.frost * 0.8)})`,
          backdropFilter: `blur(${Math.max(10, optics.blur)}px) saturate(${optics.saturation})`,
          WebkitBackdropFilter: `blur(${Math.max(10, optics.blur)}px) saturate(${optics.saturation})`,
          boxShadow: checked
            ? [
                "0 6px 18px -4px rgba(56, 152, 255, 0.45)",
                "inset 0 1px 1px rgba(255, 255, 255, 0.72)",
                "inset 0 0 0 1px rgba(147, 197, 253, 0.65)",
              ].join(", ")
            : [
                "0 4px 12px -4px var(--gx-drop-shadow)",
                "inset 0 1px 1px rgba(255, 255, 255, 0.55)",
                "inset 0 0 0 1px var(--gx-border)",
              ].join(", "),
        }}
      >
        <motion.span
          layout
          transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill}
          className={cn(
            "block h-6 w-6 rounded-full",
            checked ? "ml-auto" : "mr-auto"
          )}
          style={{
            background:
              "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.74) 60%, rgba(224,242,254,0.68) 100%)",
            boxShadow:
              "0 2px 8px rgba(0,0,0,0.22), inset 0 1px 1px #ffffff, inset 0 0 0 1px rgba(255,255,255,0.85)",
          }}
        />
      </span>
      {label && (
        <span className="text-sm font-medium text-[var(--gx-fg)]">{label}</span>
      )}
    </button>
  );
}
