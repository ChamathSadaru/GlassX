"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface, MotionGlassSurface } from "./glass-surface";

export interface GlassDropdownOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string;
}

export interface GlassDropdownProps {
  options: GlassDropdownOption[];
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  className?: string;
}

/**
 * Full-rounded Liquid Glass Dropdown / Select with spring menu & pill option rows.
 * Fully synced to Live Optics Lab.
 */
export function GlassDropdown({
  options,
  value,
  onValueChange,
  placeholder = "Select an option",
  icon,
  className,
}: GlassDropdownProps) {
  const [open, setOpen] = useState(false);
  const [hoveredVal, setHoveredVal] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useGlassX();

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <GlassSurface
        radius={999}
        className={cn(
          "w-full transition-shadow duration-200",
          open && "ring-2 ring-[var(--gx-accent)]/65"
        )}
      >
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-12 w-full cursor-pointer items-center justify-between gap-2.5 rounded-full px-4 text-sm font-medium text-[var(--gx-fg)] outline-none"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            {(selected?.icon || icon) && (
              <span className="shrink-0 text-[var(--gx-fg-muted)]">
                {selected?.icon ?? icon}
              </span>
            )}
            <span
              className={cn(
                "truncate",
                !selected && "text-[var(--gx-fg-subtle)]"
              )}
            >
              {selected ? selected.label : placeholder}
            </span>
          </span>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.press}
            className="shrink-0 text-[var(--gx-fg-muted)]"
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </button>
      </GlassSurface>

      <AnimatePresence>
        {open && (
          <MotionGlassSurface
            radius={26}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -6, scale: 0.97 }
            }
            animate={
              reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -6, scale: 0.97 }
            }
            transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill}
            className="absolute left-0 right-0 top-[calc(100%+8px)] z-40"
            contentClassName="p-1.5"
          >
              <ul
                role="listbox"
                className="space-y-0.5"
                onMouseLeave={() => setHoveredVal(null)}
              >
                {options.map((opt) => {
                  const isSelected = opt.value === value;
                  const showHighlight = hoveredVal
                    ? hoveredVal === opt.value
                    : isSelected;
                  return (
                    <li key={opt.value} role="option" aria-selected={isSelected}>
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredVal(opt.value)}
                        onClick={() => {
                          onValueChange(opt.value);
                          setOpen(false);
                        }}
                        className={cn(
                          "relative flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-full px-3.5 py-2.5 text-left text-sm font-medium transition-colors duration-150 outline-none",
                          showHighlight
                            ? "text-[var(--gx-fg)]"
                            : "text-[var(--gx-fg-muted)]"
                        )}
                      >
                        {showHighlight && (
                          <motion.span
                            layoutId="gx-dropdown-hover-pill"
                            transition={
                              reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill
                            }
                            className="pointer-events-none absolute inset-0 rounded-full bg-white/20"
                            style={{
                              boxShadow:
                                "inset 0 1px 0.5px rgba(255,255,255,0.42), inset 0 0 0 1px rgba(255,255,255,0.18)",
                            }}
                          />
                        )}
                        <span className="relative z-10 flex min-w-0 items-center gap-2.5">
                          {opt.icon && (
                            <span className="shrink-0">{opt.icon}</span>
                          )}
                          <span className="truncate">{opt.label}</span>
                        </span>
                        <span className="relative z-10 flex shrink-0 items-center gap-2">
                          {opt.badge && (
                            <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold">
                              {opt.badge}
                            </span>
                          )}
                          {isSelected && (
                            <Check className="h-4 w-4 text-[var(--gx-fg)]" />
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
          </MotionGlassSurface>
        )}
      </AnimatePresence>
    </div>
  );
}
