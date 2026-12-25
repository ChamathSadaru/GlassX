"use client";

import React from "react";
import { AnimatePresence } from "motion/react";
import { Sparkles, X } from "lucide-react";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { MotionGlassSurface } from "./glass-surface";

export interface GlassToastItem {
  id: number;
  message: string;
}

export interface GlassToastStackProps {
  toasts: GlassToastItem[];
  onDismiss: (id: number) => void;
}

/**
 * Full-rounded floating Liquid Glass toast notifications with spring slide-in.
 */
export function GlassToastStack({ toasts, onDismiss }: GlassToastStackProps) {
  const { reducedMotion } = useGlassX();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 top-20 z-50 flex flex-col items-end gap-2.5 sm:right-6"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <MotionGlassSurface
            key={toast.id}
            layout
            radius={999}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: 24, scale: 0.94 }
            }
            animate={
              reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: 20, scale: 0.95 }
            }
            transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill}
            className="pointer-events-auto"
            contentClassName="flex items-center gap-2.5 pl-3.5 pr-2.5 py-2 text-xs font-medium text-[var(--gx-fg)]"
          >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/25">
                <Sparkles className="h-3 w-3" />
              </span>
              <span className="max-w-[260px] truncate">{toast.message}</span>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => onDismiss(toast.id)}
                className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--gx-fg-muted)] transition-colors hover:bg-white/20 hover:text-[var(--gx-fg)]"
              >
                <X className="h-3 w-3" />
              </button>
          </MotionGlassSurface>
        ))}
      </AnimatePresence>
    </div>
  );
}
