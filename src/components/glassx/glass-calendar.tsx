"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Calendar as CalendarIcon,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface, MotionGlassSurface } from "./glass-surface";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

/* 1. GlassCalendar — Interactive monthly calendar with spring day orb */
export interface GlassCalendarProps {
  selected?: Date;
  onSelect?: (date: Date) => void;
  className?: string;
}

export function GlassCalendar({
  selected,
  onSelect,
  className,
}: GlassCalendarProps) {
  const initial = selected ?? new Date();
  const [viewYear, setViewYear] = useState(initial.getFullYear());
  const [viewMonth, setViewMonth] = useState(initial.getMonth());
  const layoutId = useId();
  const { reducedMotion } = useGlassX();

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const isSelected = (day: number) =>
    selected &&
    selected.getFullYear() === viewYear &&
    selected.getMonth() === viewMonth &&
    selected.getDate() === day;

  return (
    <GlassSurface
      radius={28}
      specularFollow={false}
      className={cn("w-full max-w-[300px]", className)}
      contentClassName="p-4"
    >
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          onClick={prevMonth}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/12 text-[var(--gx-fg)] transition-colors hover:bg-white/24"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-sm font-semibold text-[var(--gx-fg)]">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </span>
        <button
          type="button"
          aria-label="Next month"
          onClick={nextMonth}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/12 text-[var(--gx-fg)] transition-colors hover:bg-white/24"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Weekdays */}
      <div className="mb-1.5 grid grid-cols-7 text-center text-[11px] font-medium text-[var(--gx-fg-subtle)]">
        {WEEKDAYS.map((d) => (
          <span key={d} className="py-1">
            {d}
          </span>
        ))}
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {cells.map((day, idx) => {
          if (day === null) return <span key={`e-${idx}`} />;
          const active = Boolean(isSelected(day));
          return (
            <button
              key={day}
              type="button"
              onClick={() => onSelect?.(new Date(viewYear, viewMonth, day))}
              className={cn(
                "relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-xs font-medium tabular-nums transition-colors outline-none",
                active
                  ? "text-white"
                  : "text-[var(--gx-fg)] hover:bg-white/15"
              )}
            >
              {active && (
                <motion.span
                  layoutId={`gx-cal-day-${layoutId}`}
                  transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill}
                  className="pointer-events-none absolute inset-0 rounded-full bg-[var(--gx-accent)] shadow-[0_4px_14px_-2px_var(--gx-accent-glow)]"
                />
              )}
              <span className="relative z-10">{day}</span>
            </button>
          );
        })}
      </div>
    </GlassSurface>
  );
}

/* 2. GlassDatePicker — Full-rounded trigger pill with floating GlassCalendar */
export interface GlassDatePickerProps {
  value?: Date;
  onChange: (date: Date) => void;
  placeholder?: string;
  className?: string;
}

export function GlassDatePicker({
  value,
  onChange,
  placeholder = "Pick a date",
  className,
}: GlassDatePickerProps) {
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

  const formatted = value
    ? value.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : placeholder;

  return (
    <div ref={ref} className={cn("relative w-full", className)}>
      <GlassSurface
        radius={999}
        className={cn(
          "w-full transition-shadow duration-200",
          open && "ring-2 ring-[var(--gx-accent)]/65"
        )}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-12 w-full cursor-pointer items-center justify-between gap-2.5 rounded-full px-4 text-sm font-medium text-[var(--gx-fg)] outline-none"
        >
          <span className="flex items-center gap-2.5">
            <CalendarIcon className="h-4 w-4 text-[var(--gx-fg-muted)]" />
            <span className={!value ? "text-[var(--gx-fg-subtle)]" : undefined}>
              {formatted}
            </span>
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-[var(--gx-fg-muted)] transition-transform duration-200",
              open && "rotate-180"
            )}
          />
        </button>
      </GlassSurface>

      <AnimatePresence>
        {open && (
          <MotionGlassSurface
            radius={28}
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }
            }
            animate={
              reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }
            }
            transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill}
            className="absolute left-0 top-[calc(100%+10px)] z-40 w-[300px]"
          >
            <GlassCalendar
              selected={value}
              className="border-none bg-transparent shadow-none"
              onSelect={(d) => {
                onChange(d);
                setOpen(false);
              }}
            />
          </MotionGlassSurface>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 3. GlassCombobox — Full-rounded searchable select */
export interface GlassComboboxOption {
  value: string;
  label: string;
}

export interface GlassComboboxProps {
  options: GlassComboboxOption[];
  value: string;
  onValueChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}

export function GlassCombobox({
  options,
  value,
  onValueChange,
  placeholder = "Search framework...",
  className,
}: GlassComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useGlassX();

  const selected = options.find((o) => o.value === value);
  const filtered = options.filter((o) =>
    o.label.toLowerCase().includes(query.toLowerCase())
  );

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
    <div ref={ref} className={cn("relative w-full", className)}>
      <GlassSurface
        radius={999}
        className={cn(
          "w-full transition-shadow duration-200",
          open && "ring-2 ring-[var(--gx-accent)]/65"
        )}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-12 w-full cursor-pointer items-center justify-between gap-2.5 rounded-full px-4 text-sm font-medium text-[var(--gx-fg)] outline-none"
        >
          <span className="truncate">
            {selected ? selected.label : placeholder}
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 shrink-0 text-[var(--gx-fg-muted)] transition-transform duration-200",
              open && "rotate-180"
            )}
          />
        </button>
      </GlassSurface>

      <AnimatePresence>
        {open && (
          <MotionGlassSurface
            radius={26}
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }
            }
            animate={
              reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }
            }
            transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill}
            className="absolute left-0 right-0 top-[calc(100%+8px)] z-40"
            contentClassName="p-2"
          >
              <div className="mb-2 flex items-center gap-2 rounded-full bg-white/12 px-3 py-2">
                <Search className="h-3.5 w-3.5 text-[var(--gx-fg-muted)]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type to filter..."
                  className="w-full bg-transparent text-xs text-[var(--gx-fg)] placeholder:text-[var(--gx-fg-subtle)] outline-none"
                />
              </div>
              <ul className="max-h-44 space-y-0.5 overflow-y-auto">
                {filtered.length === 0 ? (
                  <li className="px-3 py-3 text-center text-xs text-[var(--gx-fg-muted)]">
                    No match found
                  </li>
                ) : (
                  filtered.map((opt) => {
                    const active = opt.value === value;
                    return (
                      <li key={opt.value}>
                        <button
                          type="button"
                          onClick={() => {
                            onValueChange(opt.value);
                            setQuery("");
                            setOpen(false);
                          }}
                          className={cn(
                            "flex w-full cursor-pointer items-center justify-between rounded-full px-3.5 py-2 text-xs font-medium transition-colors",
                            active
                              ? "bg-white/22 text-[var(--gx-fg)]"
                              : "text-[var(--gx-fg-muted)] hover:bg-white/14 hover:text-[var(--gx-fg)]"
                          )}
                        >
                          <span>{opt.label}</span>
                          {active && <Check className="h-3.5 w-3.5" />}
                        </button>
                      </li>
                    );
                  })
                )}
              </ul>
          </MotionGlassSurface>
        )}
      </AnimatePresence>
    </div>
  );
}
