"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  ChevronDown,
  Clock,
  FileText,
  Sparkles,
  UploadCloud,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface, MotionGlassSurface } from "./glass-surface";
import { GlassButton } from "./glass-button";
import { GlassInput } from "./glass-input";
import { MorphActionButton } from "./glass-creative-buttons";

/**
 * 1. GlassTimePicker — Full-rounded Liquid Glass Time Picker with spring popup.
 */
export interface GlassTimePickerProps {
  value?: string;
  onChange?: (time: string) => void;
  className?: string;
}

export function GlassTimePicker({
  value = "10:30 AM",
  onChange,
  className,
}: GlassTimePickerProps) {
  const [open, setOpen] = useState(false);
  const [hour, setHour] = useState("10");
  const [minute, setMinute] = useState("30");
  const [period, setPeriod] = useState<"AM" | "PM">("AM");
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

  const hours = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
  const minutes = ["00", "10", "15", "20", "30", "40", "45", "50"];

  const commit = (h: string, m: string, p: "AM" | "PM") => {
    setHour(h);
    setMinute(m);
    setPeriod(p);
    onChange?.(`${h}:${m} ${p}`);
  };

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
            <Clock className="h-4 w-4 text-[var(--gx-fg-muted)]" />
            <span className="tabular-nums">{value}</span>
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
            radius={26}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            transition={GLASS_SPRINGS.pill}
            className="absolute left-0 top-[calc(100%+10px)] z-40 w-68"
            contentClassName="p-4 space-y-3"
          >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--gx-fg)]">
                  Select Time
                </span>
                <div className="flex gap-1 rounded-full bg-white/12 p-0.5">
                  {(["AM", "PM"] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => commit(hour, minute, p)}
                      className={cn(
                        "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors",
                        period === p
                          ? "bg-white/30 text-[var(--gx-fg)]"
                          : "text-[var(--gx-fg-muted)]"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="mb-1.5 text-[10px] font-medium uppercase tracking-wider text-[var(--gx-fg-subtle)]">
                    Hour
                  </p>
                  <div className="grid grid-cols-3 gap-1">
                    {hours.map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => commit(h, minute, period)}
                        className={cn(
                          "cursor-pointer rounded-full py-1 text-xs font-medium tabular-nums transition-colors",
                          hour === h
                            ? "bg-sky-400/45 text-white ring-1 ring-white/50"
                            : "text-[var(--gx-fg-muted)] hover:bg-white/15 hover:text-[var(--gx-fg)]"
                        )}
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 text-[10px] font-medium uppercase tracking-wider text-[var(--gx-fg-subtle)]">
                    Minute
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {minutes.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          commit(hour, m, period);
                          setOpen(false);
                        }}
                        className={cn(
                          "cursor-pointer rounded-full py-1 text-xs font-medium tabular-nums transition-colors",
                          minute === m
                            ? "bg-sky-400/45 text-white ring-1 ring-white/50"
                            : "text-[var(--gx-fg-muted)] hover:bg-white/15 hover:text-[var(--gx-fg)]"
                        )}
                      >
                        :{m}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
          </MotionGlassSurface>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * 2. GlassStepForm — Smooth 3-Step Liquid Glass Wizard Form.
 */
export function GlassStepForm({
  onComplete,
}: {
  onComplete?: (summary: string) => void;
}) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("ChamathZ");
  const [project, setProject] = useState("GlassX UI");
  const { reducedMotion } = useGlassX();

  const steps = ["Profile", "Project", "Launch"];

  return (
    <GlassSurface radius={28} specularFollow={false} contentClassName="p-5">
      {/* Step indicators */}
      <div className="mb-5 flex items-center justify-between gap-2">
        {steps.map((label, idx) => {
          const done = idx < step;
          const active = idx === step;
          return (
            <React.Fragment key={label}>
              <button
                type="button"
                onClick={() => setStep(idx)}
                className="flex cursor-pointer items-center gap-2 outline-none"
              >
                <span
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all",
                    done
                      ? "bg-emerald-400/45 text-white ring-1 ring-emerald-300/60"
                      : active
                        ? "bg-sky-400/45 text-white ring-1 ring-white/70 shadow-[0_0_14px_rgba(56,189,248,0.5)]"
                        : "bg-white/12 text-[var(--gx-fg-muted)] ring-1 ring-white/25"
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                </span>
                <span
                  className={cn(
                    "hidden text-xs font-medium sm:inline",
                    active ? "text-[var(--gx-fg)]" : "text-[var(--gx-fg-muted)]"
                  )}
                >
                  {label}
                </span>
              </button>
              {idx < steps.length - 1 && (
                <div className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/15">
                  <motion.div
                    animate={{ width: idx < step ? "100%" : "0%" }}
                    transition={GLASS_SPRINGS.pill}
                    className="h-full bg-gradient-to-r from-sky-300 to-emerald-300"
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Animated step body */}
      <div className="min-h-[84px]">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="s0"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 12 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
              className="space-y-2"
            >
              <label className="text-xs font-medium text-[var(--gx-fg-muted)]">
                Your Creator Name
              </label>
              <GlassInput
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
              />
            </motion.div>
          )}
          {step === 1 && (
            <motion.div
              key="s1"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 12 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
              className="space-y-2"
            >
              <label className="text-xs font-medium text-[var(--gx-fg-muted)]">
                Workspace / Library Name
              </label>
              <GlassInput
                value={project}
                onChange={(e) => setProject(e.target.value)}
                placeholder="e.g. GlassX UI"
              />
            </motion.div>
          )}
          {step === 2 && (
            <motion.div
              key="s2"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 12 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-white/20 bg-white/10 p-3.5 text-xs text-[var(--gx-fg)]"
            >
              <p className="font-semibold">Ready to Launch!</p>
              <p className="mt-1 text-[var(--gx-fg-muted)]">
                Creator: <strong>{name || "Guest"}</strong> • Project:{" "}
                <strong>{project || "GlassX"}</strong>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer navigation */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <GlassButton
          size="sm"
          variant="glass"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
        >
          Back
        </GlassButton>

        {step < steps.length - 1 ? (
          <GlassButton
            size="sm"
            variant="accent"
            onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
          >
            Next Step
          </GlassButton>
        ) : (
          <MorphActionButton
            label="Launch Now"
            successLabel="Launched!"
            icon={<Sparkles className="h-4 w-4" />}
            durationMs={1400}
            onComplete={() => {
              onComplete?.(`${project} by ${name}`);
              setTimeout(() => setStep(0), 1600);
            }}
          />
        )}
      </div>
    </GlassSurface>
  );
}

/**
 * 3. GlassDropzone — Interactive drag-and-drop Liquid Glass file uploader.
 */
interface UploadedItem {
  id: string;
  name: string;
  size: string;
}

export function GlassDropzone({
  onUpload,
}: {
  onUpload?: (count: number) => void;
}) {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<UploadedItem[]>([
    { id: "1", name: "glassx-theme.json", size: "12 KB" },
  ]);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const addFiles = (list: FileList | null) => {
    if (!list || list.length === 0) return;
    const next: UploadedItem[] = Array.from(list).map((f) => ({
      id: `${f.name}-${Date.now()}-${Math.random()}`,
      name: f.name,
      size: `${Math.max(1, Math.round(f.size / 1024))} KB`,
    }));
    setFiles((prev) => [...prev, ...next]);
    onUpload?.(next.length);
  };

  return (
    <div className="space-y-3">
      <GlassSurface
        radius={28}
        specularFollow={false}
        className={cn(
          "transition-all duration-200",
          dragging && "scale-[1.01] ring-2 ring-sky-300/80"
        )}
        contentClassName="p-5"
      >
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            addFiles(e.dataTransfer.files);
          }}
          onClick={() => inputRef.current?.click()}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-4 py-7 text-center transition-colors",
            dragging
              ? "border-sky-300 bg-sky-400/15"
              : "border-white/30 bg-white/[0.04] hover:bg-white/[0.08]"
          )}
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => addFiles(e.target.files)}
          />
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/18 text-[var(--gx-fg)] ring-1 ring-inset ring-white/40">
            <UploadCloud className="h-5 w-5" />
          </span>
          <p className="mt-3 text-sm font-semibold text-[var(--gx-fg)]">
            Drop files here or click to browse
          </p>
          <p className="mt-0.5 text-xs text-[var(--gx-fg-muted)]">
            PNG, JPG, JSON, TSX up to 25MB
          </p>
        </div>

        {/* Uploaded file pills */}
        {files.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            <AnimatePresence mode="popLayout">
              {files.map((f) => (
                <motion.div
                  key={f.id}
                  layout
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={GLASS_SPRINGS.press}
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs text-[var(--gx-fg)] ring-1 ring-inset ring-white/30"
                >
                  <FileText className="h-3.5 w-3.5 text-sky-300" />
                  <span className="max-w-[140px] truncate font-medium">
                    {f.name}
                  </span>
                  <span className="text-[10px] text-[var(--gx-fg-muted)]">
                    {f.size}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${f.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setFiles((prev) => prev.filter((item) => item.id !== f.id));
                    }}
                    className="flex h-4 w-4 cursor-pointer items-center justify-center rounded-full hover:bg-white/25"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </GlassSurface>
    </div>
  );
}
