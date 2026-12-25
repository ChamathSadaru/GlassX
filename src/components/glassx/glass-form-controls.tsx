"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Eye, EyeOff, Lock, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface, MotionGlassSurface } from "./glass-surface";

/**
 * Full-rounded Liquid Glass Password Input with smooth visibility toggle.
 */
export interface GlassPasswordInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  containerClassName?: string;
}

export const GlassPasswordInput = React.forwardRef<
  HTMLInputElement,
  GlassPasswordInputProps
>(function GlassPasswordInput(
  { className, containerClassName, onFocus, onBlur, ...rest },
  ref
) {
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <GlassSurface
      radius={999}
      specularFollow={false}
      className={cn(
        "w-full transition-shadow duration-200",
        focused && "ring-2 ring-[var(--gx-accent)]/65",
        containerClassName
      )}
      contentClassName="flex h-12 items-center gap-2.5 px-4"
    >
      <Lock className="h-4 w-4 shrink-0 text-[var(--gx-fg-muted)]" />
      <input
        ref={ref}
        type={visible ? "text" : "password"}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        className={cn(
          "w-full bg-transparent text-sm text-[var(--gx-fg)] placeholder:text-[var(--gx-fg-subtle)] outline-none",
          className
        )}
        {...rest}
      />
      <button
        type="button"
        aria-label={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible((v) => !v)}
        className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--gx-fg-muted)] transition-colors hover:bg-white/15 hover:text-[var(--gx-fg)]"
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </GlassSurface>
  );
});

/**
 * Full-rounded Pure Glass Badge / Chip.
 */
export interface GlassBadgeProps {
  children: React.ReactNode;
  dotColor?: string;
  onRemove?: () => void;
  className?: string;
}

export function GlassBadge({
  children,
  dotColor,
  onRemove,
  className,
}: GlassBadgeProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.72 }}
      transition={GLASS_SPRINGS.press}
      className="inline-flex"
    >
      <GlassSurface
        radius={999}
        refract={false}
        specularFollow={false}
        className={cn("inline-flex", className)}
        contentClassName="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[var(--gx-fg)]"
      >
        {dotColor && (
          <span
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor: dotColor,
              boxShadow: `0 0 8px ${dotColor}`,
            }}
          />
        )}
        <span>{children}</span>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label="Remove tag"
            className="ml-0.5 flex h-4 w-4 cursor-pointer items-center justify-center rounded-full text-[var(--gx-fg-muted)] transition-colors hover:bg-white/20 hover:text-[var(--gx-fg)]"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </GlassSurface>
    </motion.div>
  );
}

/**
 * Full-rounded Circular Glass Checkbox with spring check pop.
 */
export interface GlassCheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
  className?: string;
}

export function GlassCheckbox({
  checked,
  onCheckedChange,
  label,
  className,
}: GlassCheckboxProps) {
  const { reducedMotion } = useGlassX();

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[var(--gx-fg)] outline-none",
        className
      )}
    >
      <span
        className={cn(
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-200",
          checked
            ? "bg-[var(--gx-accent)] text-white shadow-[0_4px_14px_-2px_var(--gx-accent-glow)]"
            : "bg-white/15 ring-1 ring-inset ring-white/40"
        )}
      >
        <AnimatePresence initial={false}>
          {checked && (
            <motion.span
              initial={reducedMotion ? { opacity: 0 } : { scale: 0.4, opacity: 0 }}
              animate={reducedMotion ? { opacity: 1 } : { scale: 1, opacity: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { scale: 0.4, opacity: 0 }}
              transition={GLASS_SPRINGS.press}
            >
              <Check className="h-3.5 w-3.5 stroke-[2.8]" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      {label && <span>{label}</span>}
    </button>
  );
}

/**
 * Full-rounded Pill Radio Group.
 */
export interface GlassRadioOption {
  value: string;
  label: string;
}

export interface GlassRadioGroupProps {
  options: GlassRadioOption[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

export function GlassRadioGroup({
  options,
  value,
  onValueChange,
  className,
}: GlassRadioGroupProps) {
  const { reducedMotion } = useGlassX();

  return (
    <div role="radiogroup" className={cn("flex flex-wrap gap-2", className)}>
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <GlassSurface
            key={opt.value}
            radius={999}
            refract={false}
            specularFollow={false}
            className={cn(
              "inline-flex transition-shadow duration-200",
              selected && "ring-1 ring-white/70"
            )}
          >
            <button
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onValueChange(opt.value)}
              className="flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[var(--gx-fg)] outline-none"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full border border-white/55 bg-white/10">
                {selected && (
                  <motion.span
                    layoutId="gx-radio-dot"
                    transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.press}
                    className="h-2 w-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                  />
                )}
              </span>
              <span>{opt.label}</span>
            </button>
          </GlassSurface>
        );
      })}
    </div>
  );
}

/**
 * Full-rounded Floating Glass Tooltip Pill.
 */
export interface GlassTooltipProps {
  content: string;
  children: React.ReactNode;
}

export function GlassTooltip({ content, children }: GlassTooltipProps) {
  const [open, setOpen] = useState(false);
  const { reducedMotion } = useGlassX();

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      <AnimatePresence>
        {open && (
          <MotionGlassSurface
            radius={999}
            role="tooltip"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 4, scale: 0.95 }
            }
            animate={
              reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 4, scale: 0.95 }
            }
            transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.press}
            className="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 z-50 -translate-x-1/2 whitespace-nowrap"
            contentClassName="px-3.5 py-1.5 text-xs font-medium text-[var(--gx-fg)]"
          >
            {content}
          </MotionGlassSurface>
        )}
      </AnimatePresence>
    </div>
  );
}
