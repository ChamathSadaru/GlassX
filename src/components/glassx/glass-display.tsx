"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform } from "motion/react";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface } from "./glass-surface";

/* 1. GlassAlert — Full-rounded translucent alert banner */
export interface GlassAlertProps {
  variant?: "info" | "success" | "warning" | "danger";
  title: string;
  description?: string;
  onDismiss?: () => void;
  className?: string;
}

const ALERT_META = {
  info: { icon: Info, color: "#38bdf8" },
  success: { icon: CheckCircle2, color: "#4ade80" },
  warning: { icon: AlertTriangle, color: "#fbbf24" },
  danger: { icon: XCircle, color: "#fb7185" },
};

export function GlassAlert({
  variant = "info",
  title,
  description,
  onDismiss,
  className,
}: GlassAlertProps) {
  const { icon: Icon, color } = ALERT_META[variant];

  return (
    <GlassSurface
      radius={28}
      specularFollow={false}
      className={className}
      contentClassName="flex items-start gap-3 px-4 py-3.5"
    >
      <span
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15"
        style={{ color, boxShadow: `0 0 14px -2px ${color}` }}
      >
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-[var(--gx-fg)]">{title}</p>
        {description && (
          <p className="mt-0.5 text-xs text-[var(--gx-fg-muted)]">
            {description}
          </p>
        )}
      </div>
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss alert"
          onClick={onDismiss}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--gx-fg-muted)] transition-colors hover:bg-white/15 hover:text-[var(--gx-fg)]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </GlassSurface>
  );
}

/* 2. GlassProgress — Full-rounded spring-animated liquid progress bar */
export interface GlassProgressProps {
  value: number;
  label?: string;
  className?: string;
}

export function GlassProgress({ value, label, className }: GlassProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const smooth = useSpring(clamped, GLASS_SPRINGS.liquid);
  const width = useTransform(smooth, (v) => `${v}%`);

  useEffect(() => {
    smooth.set(clamped);
  }, [clamped, smooth]);

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {label && (
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="text-[var(--gx-fg-muted)]">{label}</span>
          <span className="tabular-nums text-[var(--gx-fg)]">{clamped}%</span>
        </div>
      )}
      <GlassSurface
        radius={999}
        specularFollow={false}
        className="h-3.5 w-full overflow-hidden"
        contentClassName="p-0.5"
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            width,
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.65) 0%, #38bdf8 55%, #818cf8 100%)",
            boxShadow: "0 0 12px rgba(56, 189, 248, 0.55)",
          }}
        />
      </GlassSurface>
    </div>
  );
}

/* 3. GlassAvatar & GlassAvatarGroup — Circular crystal-rimmed avatars */
export interface GlassAvatarProps {
  initials: string;
  gradient?: string;
  online?: boolean;
  className?: string;
}

export function GlassAvatar({
  initials,
  gradient,
  online,
  className,
}: GlassAvatarProps) {
  const { optics, reducedMotion } = useGlassX();

  return (
    <motion.div
      whileHover={reducedMotion ? undefined : { scale: 1.1, y: -2 }}
      transition={GLASS_SPRINGS.press}
      className={cn(
        "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-bold text-[var(--gx-fg)] shadow-lg",
        className
      )}
      style={{
        backgroundColor: `rgb(var(--gx-surface-tint) / ${Math.min(0.42, Math.max(0.14, optics.frost))})`,
        backgroundImage: gradient
          ? `linear-gradient(135deg, rgba(255,255,255,0.34), rgba(255,255,255,0.06))`
          : undefined,
        backdropFilter: `blur(${Math.max(10, optics.blur)}px) saturate(${optics.saturation})`,
        WebkitBackdropFilter: `blur(${Math.max(10, optics.blur)}px) saturate(${optics.saturation})`,
        boxShadow: [
          "0 8px 20px -6px var(--gx-drop-shadow)",
          "inset 0 1.5px 1px rgba(255,255,255,0.85)",
          "inset 0 -1px 1px rgba(255,255,255,0.28)",
          "inset 0 0 0 1px rgba(255,255,255,0.48)",
        ].join(", "),
      }}
    >
      {/* Subtle colored glass aura tint */}
      {gradient && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full opacity-35"
          style={{ background: gradient }}
        />
      )}
      <span className="relative z-10">{initials}</span>
      {online && (
        <span className="absolute bottom-0 right-0 z-20 h-3 w-3 rounded-full bg-emerald-400/90 ring-2 ring-white/80 shadow-[0_0_10px_#4ade80]" />
      )}
    </motion.div>
  );
}

/* 4. GlassSkeleton — Translucent pulsing liquid glass loader */
export function GlassSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-full bg-white/18 ring-1 ring-inset ring-white/25 backdrop-blur-md",
        className
      )}
    />
  );
}

/* 5. GlassTable — Translucent glass data table */
export interface GlassTableRow {
  id: string;
  name: string;
  initials: string;
  gradient: string;
  role: string;
  status: "Active" | "Syncing" | "Idle";
  latency: string;
}

export function GlassTable({ rows }: { rows: GlassTableRow[] }) {
  return (
    <GlassSurface radius={26} specularFollow={false} className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-white/15 text-[var(--gx-fg-subtle)]">
              <th className="px-4 py-3 font-medium">Component</th>
              <th className="px-4 py-3 font-medium">Layer</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 text-right font-medium">Frame</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((row) => (
              <tr
                key={row.id}
                className="transition-colors hover:bg-white/10"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white ring-1 ring-white/50"
                      style={{ background: row.gradient }}
                    >
                      {row.initials}
                    </span>
                    <span className="font-medium text-[var(--gx-fg)]">
                      {row.name}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-[var(--gx-fg-muted)]">{row.role}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-[var(--gx-fg)]">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor:
                          row.status === "Active"
                            ? "#4ade80"
                            : row.status === "Syncing"
                              ? "#38bdf8"
                              : "#fbbf24",
                      }}
                    />
                    {row.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-mono text-[var(--gx-fg-muted)]">
                  {row.latency}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassSurface>
  );
}

/* 6. GlassTextarea — Rounded multi-line glass input with live char counter */
export interface GlassTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  maxLength?: number;
}

export function GlassTextarea({
  maxLength = 160,
  className,
  onChange,
  ...rest
}: GlassTextareaProps) {
  const [focused, setFocused] = useState(false);
  const [count, setCount] = useState(0);

  return (
    <GlassSurface
      radius={24}
      specularFollow={false}
      className={cn(
        "w-full transition-shadow duration-200",
        focused && "ring-2 ring-[var(--gx-accent)]/65"
      )}
      contentClassName="p-4"
    >
      <textarea
        rows={3}
        maxLength={maxLength}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => {
          setCount(e.target.value.length);
          onChange?.(e);
        }}
        className={cn(
          "w-full resize-none bg-transparent text-sm text-[var(--gx-fg)] placeholder:text-[var(--gx-fg-subtle)] outline-none",
          className
        )}
        {...rest}
      />
      <div className="mt-1 flex justify-end text-[10px] tabular-nums text-[var(--gx-fg-subtle)]">
        {count}/{maxLength}
      </div>
    </GlassSurface>
  );
}

/* 7. GlassOtpInput — Circular full-rounded OTP slots with spring focus pop */
export interface GlassOtpInputProps {
  length?: number;
  value: string;
  onChange: (val: string) => void;
}

export function GlassOtpInput({
  length = 6,
  value,
  onChange,
}: GlassOtpInputProps) {
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const { reducedMotion } = useGlassX();

  const chars = Array.from({ length }, (_, i) => value[i] ?? "");

  const handleInput = (idx: number, raw: string) => {
    const digit = raw.replace(/\D/g, "").slice(-1);
    const next = [...chars];
    next[idx] = digit;
    onChange(next.join(""));
    if (digit && idx < length - 1) {
      inputsRef.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !chars[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  return (
    <div className="flex items-center gap-2">
      {chars.map((ch, idx) => (
        <motion.div
          key={idx}
          whileFocus={reducedMotion ? undefined : { scale: 1.08 }}
          transition={GLASS_SPRINGS.press}
        >
          <GlassSurface
            radius={999}
            specularFollow={false}
            className="h-11 w-11"
          >
            <input
              ref={(el) => {
                inputsRef.current[idx] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={ch}
              onChange={(e) => handleInput(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              aria-label={`Digit ${idx + 1}`}
              className="h-full w-full rounded-full bg-transparent text-center text-sm font-semibold text-[var(--gx-fg)] outline-none focus:ring-2 focus:ring-[var(--gx-accent)]/70"
            />
          </GlassSurface>
        </motion.div>
      ))}
    </div>
  );
}
