"use client";

import React, { useId } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface } from "./glass-surface";

export interface GlassTabBarItem {
  value: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

export interface GlassTabBarProps {
  items: GlassTabBarItem[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

export function GlassTabBar({
  items,
  value,
  onValueChange,
  className,
}: GlassTabBarProps) {
  const layoutId = useId();
  const { reducedMotion } = useGlassX();

  return (
    <GlassSurface
      radius={999}
      refract
      className={cn("inline-flex max-w-full shadow-[0_20px_48px_-14px_rgba(0,0,0,0.34)]", className)}
      contentClassName="flex items-center gap-1 p-1.5"
      role="tablist"
      aria-label="Floating tab bar"
    >
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onValueChange(item.value)}
            className={cn(
              "relative flex min-w-[68px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full px-4 py-2 text-[11px] font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[var(--gx-accent)] sm:min-w-[82px]",
              active
                ? "text-[var(--gx-fg)]"
                : "text-[var(--gx-fg-muted)] hover:text-[var(--gx-fg)]"
            )}
          >
            {active && (
              <motion.span
                layoutId={`gx-tabbar-pill-${layoutId}`}
                transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill}
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.16) 100%)",
                  boxShadow: [
                    "0 4px 14px -4px rgba(0,0,0,0.18)",
                    "inset 0 1px 0.5px rgba(255,255,255,0.72)",
                    "inset 0 0 0 1px rgba(255,255,255,0.38)",
                  ].join(", "),
                }}
              />
            )}

            <span className="relative z-10 flex items-center justify-center">
              {item.icon}
              {typeof item.badge === "number" && item.badge > 0 && (
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--gx-danger)] px-1 text-[10px] font-bold leading-none text-white shadow-sm"
                >
                  {item.badge > 99 ? "99+" : item.badge}
                </motion.span>
              )}
            </span>
            <span className="relative z-10 leading-tight">{item.label}</span>
          </button>
        );
      })}
    </GlassSurface>
  );
}
