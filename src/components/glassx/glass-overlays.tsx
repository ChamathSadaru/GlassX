"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { MotionGlassSurface } from "./glass-surface";

/* 1. GlassDrawer — Smooth spring slide-in side sheet */
export interface GlassDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function GlassDrawer({
  open,
  onClose,
  title,
  description,
  children,
  footer,
}: GlassDrawerProps) {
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
          className="fixed inset-0 z-50 flex justify-end p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/28 backdrop-blur-sm"
          />

          <MotionGlassSurface
            radius={32}
            initial={reducedMotion ? { opacity: 0 } : { x: "105%", opacity: 0.7 }}
            animate={reducedMotion ? { opacity: 1 } : { x: 0, opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { x: "105%", opacity: 0.7 }}
            transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.sheet}
            className="relative z-10 h-full w-full max-w-sm"
            contentClassName="flex h-full flex-col p-6"
          >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-[var(--gx-fg)]">
                    {title}
                  </h2>
                  {description && (
                    <p className="mt-1 text-xs text-[var(--gx-fg-muted)]">
                      {description}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  aria-label="Close drawer"
                  onClick={onClose}
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/15 text-[var(--gx-fg-muted)] transition-colors hover:bg-white/25 hover:text-[var(--gx-fg)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 flex-1 overflow-y-auto text-sm text-[var(--gx-fg-muted)]">
                {children}
              </div>

              {footer && (
                <div className="mt-5 flex items-center justify-end gap-2 border-t border-white/15 pt-4">
                  {footer}
                </div>
              )}
          </MotionGlassSurface>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 2. GlassPopover — Spring-pop floating glass popover */
export interface GlassPopoverProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: "left" | "right";
  className?: string;
}

export function GlassPopover({
  trigger,
  children,
  align = "left",
  className,
}: GlassPopoverProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useGlassX();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={cn("relative inline-flex", className)}>
      <div onClick={() => setOpen((v) => !v)}>{trigger}</div>

      <AnimatePresence>
        {open && (
          <MotionGlassSurface
            radius={26}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 6, scale: 0.96 }
            }
            animate={
              reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 6, scale: 0.96 }
            }
            transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill}
            className={cn(
              "absolute top-[calc(100%+10px)] z-40 w-72",
              align === "right" ? "right-0" : "left-0"
            )}
            contentClassName="p-4"
          >
            {children}
          </MotionGlassSurface>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 3. GlassActionMenu — Floating glass menu with fluid layoutId hover pill */
export interface GlassMenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  danger?: boolean;
  onSelect?: () => void;
}

export interface GlassActionMenuProps {
  trigger: React.ReactNode;
  items: GlassMenuItem[];
  align?: "left" | "right";
}

export function GlassActionMenu({
  trigger,
  items,
  align = "left",
}: GlassActionMenuProps) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useGlassX();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative inline-flex">
      <div onClick={() => setOpen((v) => !v)}>{trigger}</div>

      <AnimatePresence>
        {open && (
          <MotionGlassSurface
            radius={24}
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
            className={cn(
              "absolute top-[calc(100%+10px)] z-40 w-56",
              align === "right" ? "right-0" : "left-0"
            )}
            contentClassName="p-1.5"
          >
              <ul
                role="menu"
                className="space-y-0.5"
                onMouseLeave={() => setHovered(null)}
              >
                {items.map((item) => {
                  const isHov = hovered === item.id;
                  return (
                    <li key={item.id} role="menuitem">
                      <button
                        type="button"
                        onMouseEnter={() => setHovered(item.id)}
                        onClick={() => {
                          item.onSelect?.();
                          setOpen(false);
                        }}
                        className={cn(
                          "relative flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-full px-3.5 py-2 text-left text-xs font-medium transition-colors outline-none",
                          item.danger
                            ? "text-rose-300"
                            : "text-[var(--gx-fg)]"
                        )}
                      >
                        {isHov && (
                          <motion.span
                            layoutId="gx-action-menu-pill"
                            transition={
                              reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill
                            }
                            className={cn(
                              "pointer-events-none absolute inset-0 rounded-full",
                              item.danger ? "bg-rose-500/25" : "bg-white/18"
                            )}
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-2.5">
                          {item.icon}
                          <span>{item.label}</span>
                        </span>
                        {item.shortcut && (
                          <span className="relative z-10 font-mono text-[10px] opacity-60">
                            {item.shortcut}
                          </span>
                        )}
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
