"use client";

import React, { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bold,
  ChevronDown,
  ChevronLeft,
  Compass,
  FolderOpen,
  Home,
  Italic,
  Layers,
  Settings,
  Underline,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface } from "./glass-surface";
import { GlassButton } from "./glass-button";

/* 1. GlassButtonGroup — Joined full-rounded glass button capsule */
export interface GlassButtonGroupProps {
  items: { label: string; onClick?: () => void }[];
  className?: string;
}

export function GlassButtonGroup({ items, className }: GlassButtonGroupProps) {
  return (
    <GlassSurface
      radius={999}
      specularFollow={false}
      className={cn("inline-flex overflow-hidden", className)}
      contentClassName="inline-flex divide-x divide-white/20"
    >
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          onClick={item.onClick}
          className="cursor-pointer px-4 py-2.5 text-xs font-medium text-[var(--gx-fg)] transition-colors hover:bg-white/18 active:bg-white/25"
        >
          {item.label}
        </button>
      ))}
    </GlassSurface>
  );
}

/* 2. GlassToggle & GlassToggleGroup — Multi-select glass formatting toggles */
export function GlassToggleGroup() {
  const [active, setActive] = useState<string[]>(["bold"]);
  const toggle = (key: string) =>
    setActive((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );

  const opts = [
    { key: "bold", icon: <Bold className="h-4 w-4" />, label: "Bold" },
    { key: "italic", icon: <Italic className="h-4 w-4" />, label: "Italic" },
    { key: "underline", icon: <Underline className="h-4 w-4" />, label: "Underline" },
  ];

  return (
    <GlassSurface
      radius={999}
      specularFollow={false}
      className="inline-flex"
      contentClassName="flex items-center gap-1 p-1"
    >
      {opts.map((opt) => {
        const isOn = active.includes(opt.key);
        return (
          <button
            key={opt.key}
            type="button"
            aria-label={opt.label}
            aria-pressed={isOn}
            onClick={() => toggle(opt.key)}
            className={cn(
              "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all duration-200",
              isOn
                ? "bg-white/85 text-slate-900 shadow-sm"
                : "text-[var(--gx-fg-muted)] hover:bg-white/15 hover:text-[var(--gx-fg)]"
            )}
          >
            {opt.icon}
          </button>
        );
      })}
    </GlassSurface>
  );
}

/* 3. GlassSpinner — Crisp luminous SVG crystal spinning ring */
export function GlassSpinner({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const px = size === "sm" ? 20 : size === "lg" ? 42 : 30;
  const stroke = size === "sm" ? 2.5 : size === "lg" ? 3.5 : 3;

  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn("inline-flex items-center justify-center", className)}
      style={{ width: px, height: px }}
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 36 36"
        className="animate-spin"
        style={{ animationDuration: "0.9s" }}
      >
        <defs>
          <linearGradient id={`gx-spin-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        {/* Translucent glass base ring */}
        <circle
          cx="18"
          cy="18"
          r="14"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth={stroke}
        />
        {/* Luminous spinning arc */}
        <circle
          cx="18"
          cy="18"
          r="14"
          fill="none"
          stroke={`url(#gx-spin-${size})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray="62 28"
          style={{ filter: "drop-shadow(0 0 5px rgba(56,189,248,0.75))" }}
        />
      </svg>
    </span>
  );
}

/* 4. GlassKbd — Full-rounded keyboard shortcut cap */
export function GlassKbd({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <kbd
      className={cn(
        "inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-white/15 px-2 font-mono text-[11px] font-semibold text-[var(--gx-fg)] ring-1 ring-inset ring-white/35 shadow-[inset_0_1px_1px_rgba(255,255,255,0.55)] backdrop-blur-md",
        className
      )}
    >
      {children}
    </kbd>
  );
}

/* 5. GlassSeparator — Luminous crystal hairline divider */
export function GlassSeparator({ className }: { className?: string }) {
  return (
    <div
      role="separator"
      className={cn("h-px w-full", className)}
      style={{
        background:
          "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.45) 50%, transparent 100%)",
      }}
    />
  );
}

/* 6. GlassEmpty — Liquid Glass empty state */
export function GlassEmpty({
  title = "No items yet",
  description = "Create your first Liquid Glass preset to see it listed here.",
  actionLabel = "Create Preset",
  onAction,
}: {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <GlassSurface
      radius={28}
      specularFollow={false}
      contentClassName="flex flex-col items-center justify-center p-6 text-center"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/18 text-[var(--gx-fg)] ring-1 ring-inset ring-white/35">
        <FolderOpen className="h-5 w-5" />
      </span>
      <h3 className="mt-3 text-sm font-semibold text-[var(--gx-fg)]">{title}</h3>
      <p className="mt-1 max-w-xs text-xs text-[var(--gx-fg-muted)]">
        {description}
      </p>
      {onAction && (
        <GlassButton size="sm" variant="glass" className="mt-4" onClick={onAction}>
          {actionLabel}
        </GlassButton>
      )}
    </GlassSurface>
  );
}

/* 7. GlassCollapsible — Smooth single-panel spring disclosure */
export function GlassCollapsible({
  title = "Advanced Optical Details",
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const { reducedMotion } = useGlassX();

  return (
    <GlassSurface radius={24} specularFollow={false} className="overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-xs font-semibold text-[var(--gx-fg)] outline-none"
      >
        <span>{title}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={GLASS_SPRINGS.press}
        >
          <ChevronDown className="h-4 w-4 text-[var(--gx-fg-muted)]" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reducedMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={GLASS_SPRINGS.pill}
            className="overflow-hidden"
          >
            <div className="border-t border-white/15 px-4 py-3 text-xs text-[var(--gx-fg-muted)]">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassSurface>
  );
}

/* 8. GlassSidebar — Collapsible Liquid Glass Navigation Sidebar */
export function GlassSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("home");
  const layoutId = useId();
  const { reducedMotion } = useGlassX();

  const links = [
    { id: "home", label: "Overview", icon: <Home className="h-4 w-4" /> },
    { id: "explore", label: "Components", icon: <Compass className="h-4 w-4" /> },
    { id: "layers", label: "Optics", icon: <Layers className="h-4 w-4" /> },
    { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <motion.div
      animate={{ width: collapsed ? 68 : 210 }}
      transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill}
      className="shrink-0"
    >
      <GlassSurface radius={28} specularFollow={false} contentClassName="p-2.5">
        <div className="mb-3 flex items-center justify-between px-1.5">
          {!collapsed && (
            <span className="text-xs font-bold tracking-tight text-[var(--gx-fg)]">
              GlassX Nav
            </span>
          )}
          <button
            type="button"
            aria-label="Toggle sidebar"
            onClick={() => setCollapsed((c) => !c)}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/15 text-[var(--gx-fg)] transition-colors hover:bg-white/25"
          >
            <motion.span
              animate={{ rotate: collapsed ? 180 : 0 }}
              transition={GLASS_SPRINGS.press}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </motion.span>
          </button>
        </div>

        <nav className="space-y-1">
          {links.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item.id)}
                className={cn(
                  "relative flex w-full cursor-pointer items-center gap-3 rounded-full px-3 py-2.5 text-xs font-medium transition-colors outline-none",
                  isActive
                    ? "text-[var(--gx-fg)]"
                    : "text-[var(--gx-fg-muted)] hover:text-[var(--gx-fg)]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId={`gx-sidebar-pill-${layoutId}`}
                    transition={GLASS_SPRINGS.pill}
                    className="pointer-events-none absolute inset-0 rounded-full bg-white/22"
                    style={{
                      boxShadow: "inset 0 1px 0.5px rgba(255,255,255,0.6)",
                    }}
                  />
                )}
                <span className="relative z-10 shrink-0">{item.icon}</span>
                {!collapsed && (
                  <span className="relative z-10 truncate">{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>
      </GlassSurface>
    </motion.div>
  );
}
