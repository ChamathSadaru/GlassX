"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  Check,
  Copy,
  MousePointerClick,
  Share2,
  Sparkles,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface, MotionGlassSurface } from "./glass-surface";
import { GlassButton } from "./glass-button";
import { GlassAvatar } from "./glass-display";

/* 1. GlassContextMenu — Right-click anywhere inside the zone to open a floating glass menu */
export interface GlassContextMenuProps {
  onAction?: (label: string) => void;
  className?: string;
}

export function GlassContextMenu({ onAction, className }: GlassContextMenuProps) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const { reducedMotion } = useGlassX();

  useEffect(() => {
    if (!pos) return;
    const close = () => setPos(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPos(null);
    };
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [pos]);

  const items = [
    { label: "Inspect Optics", icon: <Sparkles className="h-3.5 w-3.5" />, shortcut: "⌘I" },
    { label: "Copy Glass Token", icon: <Copy className="h-3.5 w-3.5" />, shortcut: "⌘C" },
    { label: "Share Preview", icon: <Share2 className="h-3.5 w-3.5" />, shortcut: "⌘S" },
    { label: "Reset Surface", icon: <Trash2 className="h-3.5 w-3.5" />, danger: true },
  ];

  return (
    <div
      onContextMenu={(e) => {
        e.preventDefault();
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({
          x: Math.min(rect.width - 190, Math.max(12, e.clientX - rect.left)),
          y: Math.min(rect.height - 150, Math.max(12, e.clientY - rect.top)),
        });
      }}
      className={cn(
        "relative flex h-44 w-full select-none flex-col items-center justify-center rounded-3xl border border-dashed border-white/30 bg-white/[0.04] p-4 text-center",
        className
      )}
    >
      <MousePointerClick className="h-5 w-5 text-[var(--gx-fg-muted)]" />
      <p className="mt-2 text-xs font-medium text-[var(--gx-fg)]">
        Right-click anywhere here
      </p>
      <p className="mt-0.5 text-[11px] text-[var(--gx-fg-muted)]">
        Opens a floating Liquid Glass Context Menu
      </p>

      <AnimatePresence>
        {pos && (
          <MotionGlassSurface
            radius={22}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
            transition={GLASS_SPRINGS.press}
            style={{ left: pos.x, top: pos.y }}
            onPointerDown={(e) => e.stopPropagation()}
            className="absolute z-50 w-48"
            contentClassName="p-1.5"
          >
              {items.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    onAction?.(item.label);
                    setPos(null);
                  }}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between rounded-full px-3 py-2 text-xs font-medium transition-colors hover:bg-white/18",
                    item.danger ? "text-rose-300" : "text-[var(--gx-fg)]"
                  )}
                >
                  <span className="flex items-center gap-2">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  {item.shortcut && (
                    <span className="font-mono text-[10px] opacity-60">
                      {item.shortcut}
                    </span>
                  )}
                </button>
              ))}
          </MotionGlassSurface>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 2. GlassAlertDialog — Destructive confirmation modal */
export interface GlassAlertDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
}

export function GlassAlertDialog({
  open,
  onClose,
  onConfirm,
  title = "Delete workspace preset?",
  description = "This action cannot be undone. Your custom optics preset will be permanently removed.",
}: GlassAlertDialogProps) {
  const { reducedMotion } = useGlassX();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="alertdialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/35 backdrop-blur-md"
          />
          <MotionGlassSurface
            radius={30}
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }
            }
            animate={
              reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }
            }
            transition={GLASS_SPRINGS.sheet}
            className="relative z-10 w-full max-w-sm"
            contentClassName="p-6 text-center"
          >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/25 text-rose-300 ring-1 ring-inset ring-rose-400/40 shadow-[0_0_20px_rgba(244,63,94,0.35)]">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-[var(--gx-fg)]">
                {title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--gx-fg-muted)]">
                {description}
              </p>
              <div className="mt-6 flex items-center justify-center gap-2.5">
                <GlassButton variant="glass" size="sm" onClick={onClose}>
                  Cancel
                </GlassButton>
                <GlassButton
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    onConfirm();
                    onClose();
                  }}
                >
                  Yes, Delete
                </GlassButton>
              </div>
          </MotionGlassSurface>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 3. GlassHoverCard — Rich floating profile/preview card on hover */
export function GlassHoverCard({
  triggerLabel = "@chamathz",
}: {
  triggerLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const { reducedMotion } = useGlassX();

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span className="cursor-pointer rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-[var(--gx-fg)] ring-1 ring-inset ring-white/30 transition-colors hover:bg-white/25">
        {triggerLabel}
      </span>

      <AnimatePresence>
        {open && (
          <MotionGlassSurface
            radius={26}
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }
            }
            animate={
              reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }
            }
            transition={GLASS_SPRINGS.pill}
            className="absolute bottom-[calc(100%+10px)] left-0 z-40 w-64"
            contentClassName="p-4"
          >
              <div className="flex items-center gap-3">
                <GlassAvatar
                  initials="CZ"
                  online
                  gradient="linear-gradient(135deg, #38bdf8, #818cf8, #f472b6)"
                />
                <div>
                  <p className="text-sm font-bold text-[var(--gx-fg)]">ChamathZ</p>
                  <p className="text-[11px] text-[var(--gx-fg-muted)]">
                    GlassX UI Architect
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--gx-fg-muted)]">
                Building silky smooth Liquid Glass React & Next.js components with live optics.
              </p>
          </MotionGlassSurface>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 4. GlassCodeBlock — Pure translucent glass code viewer with copy button */
export function GlassCodeBlock({
  filename = "glassx-demo.tsx",
  code = `import { CrystalLensButton, GlassXProvider } from "@/components/glassx";

export function Hero() {
  return (
    <GlassXProvider defaultMaterial="ios-clear">
      <CrystalLensButton>Explore</CrystalLensButton>
    </GlassXProvider>
  );
}`,
}: {
  filename?: string;
  code?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <GlassSurface radius={26} specularFollow={false} className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/15 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-xs font-medium text-[var(--gx-fg-muted)]">
            {filename}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-[var(--gx-fg)] transition-colors hover:bg-white/25"
        >
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[var(--gx-fg)]">
        {code}
      </pre>
    </GlassSurface>
  );
}

/* 5. GlassChart — Interactive Liquid Glass Bar Chart with spring hover readout */
export function GlassChart() {
  const data = [
    { label: "Mon", value: 48 },
    { label: "Tue", value: 72 },
    { label: "Wed", value: 64 },
    { label: "Thu", value: 92 },
    { label: "Fri", value: 84 },
    { label: "Sat", value: 98 },
    { label: "Sun", value: 76 },
  ];
  const [activeIdx, setActiveIdx] = useState(5);

  return (
    <GlassSurface radius={26} specularFollow={false} contentClassName="p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-[var(--gx-fg-muted)]">
            Weekly Frame Rate Score
          </p>
          <p className="mt-0.5 text-2xl font-bold tabular-nums text-[var(--gx-fg)]">
            {data[activeIdx].value}%
            <span className="ml-2 text-xs font-normal text-[var(--gx-fg-muted)]">
              ({data[activeIdx].label})
            </span>
          </p>
        </div>
        <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-[var(--gx-fg)]">
          Live Chart
        </span>
      </div>

      <div className="mt-5 grid h-36 grid-cols-7 items-end gap-2.5">
        {data.map((d, i) => {
          const isActive = i === activeIdx;
          return (
            <button
              key={d.label}
              type="button"
              onMouseEnter={() => setActiveIdx(i)}
              onClick={() => setActiveIdx(i)}
              className="group flex h-full cursor-pointer flex-col items-center justify-end gap-2 outline-none"
            >
              <motion.span
                initial={{ height: 0 }}
                animate={{ height: `${d.value}%` }}
                transition={GLASS_SPRINGS.pill}
                className={cn(
                  "w-full rounded-full transition-all duration-200",
                  isActive
                    ? "bg-gradient-to-t from-sky-400/70 via-white/85 to-white shadow-[0_0_18px_rgba(56,189,248,0.55)]"
                    : "bg-white/25 group-hover:bg-white/45"
                )}
              />
              <span className="text-[10px] font-medium text-[var(--gx-fg-muted)]">
                {d.label}
              </span>
            </button>
          );
        })}
      </div>
    </GlassSurface>
  );
}
