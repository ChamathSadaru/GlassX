"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { MotionGlassSurface } from "./glass-surface";

export interface GlassModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function GlassModal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
}: GlassModalProps) {
  const { reducedMotion } = useGlassX();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gx-modal-title"
        >
          {/* Smooth frosted backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/32 backdrop-blur-md"
          />

          {/* Liquid glass modal sheet — instant frame-1 blur */}
          <MotionGlassSurface
            radius={32}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: 14 }
            }
            animate={
              reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.sheet}
            className="relative z-10 w-full max-w-md"
            contentClassName="p-6"
          >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <h2
                    id="gx-modal-title"
                    className="text-lg font-semibold tracking-tight text-[var(--gx-fg)]"
                  >
                    {title}
                  </h2>
                  {description && (
                    <p className="mt-1 text-sm text-[var(--gx-fg-muted)]">
                      {description}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/15 text-[var(--gx-fg-muted)] transition-colors hover:bg-white/25 hover:text-[var(--gx-fg)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="text-sm text-[var(--gx-fg)]">{children}</div>

              {footer && (
                <div className="mt-6 flex items-center justify-end gap-2.5">
                  {footer}
                </div>
              )}
          </MotionGlassSurface>
        </div>
      )}
    </AnimatePresence>
  );
}
