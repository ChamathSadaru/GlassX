"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Fingerprint,
  Heart,
  Rocket,
  Send,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";

/**
 * Helper style synced to Live Optics Lab for pure crystal glass pills.
 */
function useCreativeGlassStyle(frostScale = 0.8) {
  const { optics, tier, reducedMotion } = useGlassX();
  const effectiveFrost = Math.min(0.6, Math.max(0.04, optics.frost * frostScale));
  const backdropFilter =
    tier === "clear"
      ? "none"
      : `${optics.blur > 0 ? `blur(${optics.blur}px) ` : ""}saturate(${optics.saturation})`;

  const baseStyle: React.CSSProperties = {
    backgroundColor: `rgb(var(--gx-surface-tint) / ${effectiveFrost})`,
    backdropFilter,
    WebkitBackdropFilter: backdropFilter,
    boxShadow: [
      "0 14px 32px -10px var(--gx-drop-shadow)",
      "inset 0 1px 1px var(--gx-rim-top)",
      "inset 0 -1px 1px var(--gx-rim-bottom)",
      "inset 0 0 0 1px var(--gx-border)",
      `inset 0 6px 16px -8px rgba(255,255,255,${optics.specular * 0.65})`,
    ].join(", "),
    ["--gx-spec-strength" as string]: String(optics.specular),
  };

  return { optics, reducedMotion, baseStyle };
}

/**
 * 1. MorphActionButton — Click -> text fades out, icon centers, pill smoothly shrinks into a circle
 *    whose border turns into a luminous spinning ring, then pops to a success checkmark!
 */
export interface MorphActionButtonProps {
  label?: string;
  successLabel?: string;
  icon?: React.ReactNode;
  durationMs?: number;
  onComplete?: () => void;
  className?: string;
}

export function MorphActionButton({
  label = "Send Action",
  successLabel = "Done!",
  icon = <Send className="h-4 w-4" />,
  durationMs = 2000,
  onComplete,
  className,
}: MorphActionButtonProps) {
  const [phase, setPhase] = useState<"idle" | "loading" | "done">("idle");
  const { reducedMotion, baseStyle } = useCreativeGlassStyle(0.85);
  const timerRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timerRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const handleClick = () => {
    if (phase !== "idle") return;
    setPhase("loading");
    const t1 = window.setTimeout(() => {
      setPhase("done");
      onComplete?.();
      const t2 = window.setTimeout(() => {
        setPhase("idle");
      }, 1500);
      timerRef.current.push(t2);
    }, durationMs);
    timerRef.current.push(t1);
  };

  const isCircle = phase === "loading";

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      layout
      animate={{
        width: isCircle ? 54 : phase === "done" ? 142 : 178,
      }}
      whileHover={reducedMotion || isCircle ? undefined : { scale: 1.04, y: -1 }}
      whileTap={reducedMotion || isCircle ? undefined : { scale: 0.94 }}
      transition={GLASS_SPRINGS.pill}
      className={cn(
        "group relative isolate inline-flex h-[54px] cursor-pointer select-none items-center justify-center rounded-full text-sm font-semibold text-[var(--gx-fg)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--gx-accent)]",
        className
      )}
      style={baseStyle}
    >
      {/* Spinning luminous border ring while in circular loading state */}
      <AnimatePresence>
        {isCircle && (
          <motion.span
            key="spinner-ring"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[2px] rounded-full p-[2.5px]"
            style={{
              WebkitMask:
                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
          >
            <span
              className="block h-full w-full rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0%, rgba(255,255,255,0.15) 45%, #38bdf8 78%, #ffffff 100%)",
                animation: "gx-prism-spin 0.9s linear infinite",
              }}
            />
          </motion.span>
        )}
      </AnimatePresence>

      {/* Subtle glow halo while spinning */}
      {isCircle && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-sky-400/20 blur-md"
        />
      )}

      {/* Icon + morphing text */}
      <span className="relative z-10 flex items-center justify-center gap-2 overflow-hidden px-4">
        <motion.span
          layout
          transition={GLASS_SPRINGS.pill}
          className="flex shrink-0 items-center justify-center"
        >
          <AnimatePresence mode="wait" initial={false}>
            {phase === "done" ? (
              <motion.span
                key="check"
                initial={{ scale: 0.3, rotate: -35, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                exit={{ scale: 0.3, opacity: 0 }}
                transition={GLASS_SPRINGS.press}
                className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/90 text-slate-900 shadow-[0_0_12px_#4ade80]"
              >
                <Check className="h-3.5 w-3.5 stroke-[3]" />
              </motion.span>
            ) : (
              <motion.span
                key="icon"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{
                  scale: isCircle ? 1.12 : 1,
                  opacity: 1,
                }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={GLASS_SPRINGS.press}
              >
                {icon}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.span>

        <AnimatePresence mode="popLayout" initial={false}>
          {!isCircle && (
            <motion.span
              key={phase}
              initial={{ opacity: 0, width: 0, x: -6 }}
              animate={{ opacity: 1, width: "auto", x: 0 }}
              exit={{ opacity: 0, width: 0, x: 6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="whitespace-nowrap"
            >
              {phase === "done" ? successLabel : label}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </motion.button>
  );
}

/**
 * 2. LiquidHoldButton — Press & hold to fill with luminous liquid glass wave.
 */
export interface LiquidHoldButtonProps {
  label?: string;
  doneLabel?: string;
  onConfirm?: () => void;
}

export function LiquidHoldButton({
  label = "Hold to Confirm",
  doneLabel = "Confirmed!",
  onConfirm,
}: LiquidHoldButtonProps) {
  const [holding, setHolding] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const { reducedMotion, baseStyle } = useCreativeGlassStyle(0.8);
  const holdTimer = useRef<number | null>(null);

  const startHold = () => {
    if (confirmed) return;
    setHolding(true);
    holdTimer.current = window.setTimeout(() => {
      setHolding(false);
      setConfirmed(true);
      onConfirm?.();
      window.setTimeout(() => setConfirmed(false), 1800);
    }, 1000);
  };

  const cancelHold = () => {
    setHolding(false);
    if (holdTimer.current) {
      window.clearTimeout(holdTimer.current);
      holdTimer.current = null;
    }
  };

  return (
    <motion.button
      type="button"
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      whileHover={reducedMotion ? undefined : { scale: 1.03 }}
      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
      transition={GLASS_SPRINGS.press}
      className="relative isolate inline-flex h-13 cursor-pointer select-none items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 text-sm font-semibold text-[var(--gx-fg)] outline-none"
      style={baseStyle}
    >
      {/* Rising liquid fill bar */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ width: confirmed ? "100%" : holding ? "100%" : "0%" }}
        transition={{ duration: holding ? 1.0 : 0.25, ease: "linear" }}
        className="pointer-events-none absolute inset-y-0 left-0 rounded-full"
        style={{
          background: confirmed
            ? "linear-gradient(90deg, rgba(74,222,128,0.45), rgba(56,189,248,0.45))"
            : "linear-gradient(90deg, rgba(56,189,248,0.38), rgba(129,140,248,0.52))",
        }}
      />
      <Fingerprint className="relative z-10 h-4 w-4" />
      <span className="relative z-10">{confirmed ? doneLabel : label}</span>
    </motion.button>
  );
}

/**
 * 3. OrbitGlowButton — Pure glass capsule with a glowing crystal comet orbiting the border.
 */
export function OrbitGlowButton({
  children = "Launch AI",
  onClick,
}: {
  children?: React.ReactNode;
  onClick?: () => void;
}) {
  const { reducedMotion, baseStyle } = useCreativeGlassStyle(0.8);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={reducedMotion ? undefined : { scale: 1.04, y: -1.5 }}
      whileTap={reducedMotion ? undefined : { scale: 0.95 }}
      transition={GLASS_SPRINGS.press}
      className="group relative isolate inline-flex h-13 cursor-pointer select-none items-center gap-2.5 overflow-hidden rounded-full px-7 text-sm font-semibold text-[var(--gx-fg)] outline-none"
      style={baseStyle}
    >
      {/* Orbiting comet border ring */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full p-[1.5px]"
        style={{
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      >
        <span
          className="block h-[220%] w-[220%] -translate-x-[27%] -translate-y-[27%] rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0%, transparent 72%, #38bdf8 86%, #ffffff 95%, transparent 100%)",
            animation: "gx-prism-spin 3.2s linear infinite",
          }}
        />
      </span>
      <Rocket className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}

/**
 * 4. GlassLikeBurstButton — Interactive glass button that bursts 6 glowing crystal droplets on tap.
 */
export function GlassLikeBurstButton({
  onToggle,
}: {
  onToggle?: (liked: boolean) => void;
}) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(128);
  const [burstKey, setBurstKey] = useState(0);
  const { reducedMotion, baseStyle } = useCreativeGlassStyle(0.8);

  const toggle = () => {
    const next = !liked;
    setLiked(next);
    setCount((c) => (next ? c + 1 : c - 1));
    if (next) setBurstKey((k) => k + 1);
    onToggle?.(next);
  };

  const particles = [0, 60, 120, 180, 240, 300];

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileHover={reducedMotion ? undefined : { scale: 1.05 }}
      whileTap={reducedMotion ? undefined : { scale: 0.92 }}
      transition={GLASS_SPRINGS.press}
      className="relative isolate inline-flex h-13 cursor-pointer select-none items-center gap-2.5 rounded-full px-6 text-sm font-semibold text-[var(--gx-fg)] outline-none"
      style={baseStyle}
    >
      <span className="relative flex items-center justify-center">
        {burstKey > 0 &&
          particles.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <motion.span
                key={`${burstKey}-${deg}`}
                initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                animate={{
                  x: Math.cos(rad) * 24,
                  y: Math.sin(rad) * 24,
                  scale: 0,
                  opacity: 0,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-pink-300 shadow-[0_0_8px_#f472b6]"
              />
            );
          })}
        <motion.span
          animate={{ scale: liked ? [1, 1.38, 1] : 1 }}
          transition={{ duration: 0.35 }}
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-colors",
              liked ? "fill-pink-400 text-pink-400" : "text-[var(--gx-fg)]"
            )}
          />
        </motion.span>
      </span>
      <span className="tabular-nums">{count}</span>
    </motion.button>
  );
}

/**
 * 5. GlassSplitRevealButton — Smoothly slides a glass icon badge across to reveal action text on hover.
 */
export function GlassSplitRevealButton({
  idleLabel = "Get Access",
  hoverLabel = "Join Free",
  onClick,
}: {
  idleLabel?: string;
  hoverLabel?: string;
  onClick?: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const { reducedMotion, baseStyle } = useCreativeGlassStyle(0.8);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={reducedMotion ? undefined : { scale: 1.04 }}
      whileTap={reducedMotion ? undefined : { scale: 0.95 }}
      transition={GLASS_SPRINGS.press}
      className="relative isolate inline-flex h-13 cursor-pointer select-none items-center gap-3 overflow-hidden rounded-full pl-2 pr-6 text-sm font-semibold text-[var(--gx-fg)] outline-none"
      style={baseStyle}
    >
      <motion.span
        animate={{ rotate: hovered ? 90 : 0, scale: hovered ? 1.08 : 1 }}
        transition={GLASS_SPRINGS.press}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white/25 text-[var(--gx-fg)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.75)]"
      >
        {hovered ? (
          <ArrowRight className="h-4 w-4 -rotate-90" />
        ) : (
          <Sparkles className="h-4 w-4" />
        )}
      </motion.span>
      <span className="relative h-5 overflow-hidden">
        <motion.span
          animate={{ y: hovered ? -20 : 0 }}
          transition={GLASS_SPRINGS.pill}
          className="flex flex-col leading-5"
        >
          <span>{idleLabel}</span>
          <span className="text-sky-200">{hoverLabel}</span>
        </motion.span>
      </span>
    </motion.button>
  );
}

/**
 * 6. GlassSlideConfirmButton — Drag the crystal glass orb across to unlock/confirm!
 */
export function GlassSlideConfirmButton({
  label = "Slide to Unlock",
  unlockedLabel = "Unlocked!",
  onUnlock,
}: {
  label?: string;
  unlockedLabel?: string;
  onUnlock?: () => void;
}) {
  const [unlocked, setUnlocked] = useState(false);
  const { baseStyle } = useCreativeGlassStyle(0.75);
  const maxDrag = 152;
  const x = useMotionValue(0);
  const smoothX = useSpring(x, GLASS_SPRINGS.pill);
  const textOpacity = useTransform(smoothX, [0, maxDrag * 0.65], [0.85, 0]);

  const handleDragEnd = () => {
    if (x.get() >= maxDrag * 0.78) {
      x.set(maxDrag);
      setUnlocked(true);
      onUnlock?.();
      window.setTimeout(() => {
        setUnlocked(false);
        x.set(0);
      }, 1700);
    } else {
      x.set(0);
    }
  };

  return (
    <div
      className="relative isolate flex h-13 w-[208px] select-none items-center overflow-hidden rounded-full p-1.5"
      style={baseStyle}
    >
      <motion.span
        style={{ opacity: unlocked ? 1 : textOpacity }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center pl-6 text-xs font-semibold tracking-wide text-[var(--gx-fg)]"
      >
        {unlocked ? unlockedLabel : label}
      </motion.span>

      <motion.div
        drag={unlocked ? false : "x"}
        dragConstraints={{ left: 0, right: maxDrag }}
        dragElastic={0.05}
        onDragEnd={handleDragEnd}
        style={{ x }}
        whileTap={{ scale: 0.94 }}
        className={cn(
          "relative z-10 flex h-10 w-10 cursor-grab items-center justify-center rounded-full shadow-md active:cursor-grabbing",
          unlocked
            ? "bg-emerald-400/90 text-slate-900"
            : "bg-white/85 text-slate-900"
        )}
      >
        {unlocked ? (
          <Check className="h-4 w-4 stroke-[2.8]" />
        ) : (
          <ChevronRight className="h-4 w-4" />
        )}
      </motion.div>
    </div>
  );
}
