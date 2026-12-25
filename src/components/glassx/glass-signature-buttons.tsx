"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "motion/react";
import { ArrowRight, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface } from "./glass-surface";

/**
 * Shared hook so every signature glass button reacts live to ALL Live Optics Lab sliders:
 * blur, frost, refraction, bezel, specular, dispersion, and saturation.
 */
function useLiveGlassButton(
  ref: React.RefObject<HTMLButtonElement | null>,
  frostScale = 0.85,
  magneticStrength = 4,
  refract = false
) {
  const { optics, tier, reducedMotion, registerFilter } = useGlassX();
  const [dims, setDims] = useState({ width: 0, height: 0 });

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const magX = useSpring(rawX, GLASS_SPRINGS.magnetic);
  const magY = useSpring(rawY, GLASS_SPRINGS.magnetic);

  useEffect(() => {
    const el = ref.current;
    if (!el || !refract) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setDims({ width: Math.round(rect.width), height: Math.round(rect.height) });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, refract]);

  const filterId = useMemo(() => {
    if (
      !refract ||
      tier !== "refraction" ||
      optics.refraction <= 0 ||
      dims.width < 24 ||
      dims.height < 24
    ) {
      return "";
    }
    return registerFilter({
      width: dims.width,
      height: dims.height,
      radius: Math.round(dims.height / 2),
      bezel: Math.min(optics.bezel, Math.round(dims.height * 0.45)),
      scale: optics.refraction,
      dispersion: optics.dispersion,
    });
  }, [
    refract,
    tier,
    optics.refraction,
    optics.bezel,
    optics.dispersion,
    dims.width,
    dims.height,
    registerFilter,
  ]);

  const backdropFilter = useMemo(() => {
    if (tier === "clear") return "none";
    const parts: string[] = [];
    if (filterId) parts.push(`url(#${filterId})`);
    if (optics.blur > 0) parts.push(`blur(${optics.blur}px)`);
    parts.push(`saturate(${optics.saturation})`);
    return parts.join(" ");
  }, [tier, filterId, optics.blur, optics.saturation]);

  const effectiveFrost = Math.min(0.6, Math.max(0.03, optics.frost * frostScale));

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    ref.current.style.setProperty("--gx-mx", `${(rx * 100).toFixed(1)}%`);
    ref.current.style.setProperty("--gx-my", `${(ry * 100).toFixed(1)}%`);
    if (!reducedMotion && magneticStrength > 0) {
      rawX.set((rx - 0.5) * magneticStrength * 2);
      rawY.set((ry - 0.5) * magneticStrength * 2);
    }
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return {
    optics,
    reducedMotion,
    backdropFilter,
    effectiveFrost,
    magX,
    magY,
    handlePointerMove,
    handlePointerLeave,
  };
}

/**
 * 1. CrystalLensButton — Ultra-clear double-meniscus glass capsule + caustic bottom glow.
 */
export interface CrystalLensButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  children: React.ReactNode;
}

export function CrystalLensButton({
  children,
  className,
  onPointerMove,
  onPointerLeave,
  ...rest
}: CrystalLensButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const {
    optics,
    reducedMotion,
    backdropFilter,
    effectiveFrost,
    magX,
    magY,
    handlePointerMove,
    handlePointerLeave,
  } = useLiveGlassButton(ref, 0.55, 5, true);

  return (
    <motion.button
      ref={ref}
      type="button"
      onPointerMove={(e) => {
        handlePointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        handlePointerLeave();
        onPointerLeave?.(e);
      }}
      whileHover={reducedMotion ? undefined : { scale: 1.045 }}
      whileTap={reducedMotion ? undefined : { scale: 0.94 }}
      transition={GLASS_SPRINGS.press}
      className={cn(
        "group relative isolate inline-flex h-13 cursor-pointer select-none items-center justify-center rounded-full px-9 text-base font-medium tracking-tight text-[var(--gx-fg)] outline-none transition-[background-color,box-shadow] duration-200 focus-visible:ring-2 focus-visible:ring-[var(--gx-accent)]",
        className
      )}
      style={{
        x: reducedMotion ? 0 : magX,
        y: reducedMotion ? 0 : magY,
        backgroundColor: `rgb(var(--gx-surface-tint) / ${effectiveFrost})`,
        backdropFilter,
        WebkitBackdropFilter: backdropFilter,
        boxShadow: [
          "0 16px 34px -12px var(--gx-drop-shadow)",
          "0 0 0 1px var(--gx-border)",
          "inset 0 0 0 1.5px var(--gx-rim-top)",
          "inset 0 0 0 3.5px var(--gx-rim-side)",
          `inset 0 4px 12px rgba(255, 255, 255, ${optics.specular * 0.78})`,
          "inset 0 -8px 18px rgba(147, 197, 253, 0.24)",
        ].join(", "),
        ["--gx-spec-strength" as string]: String(Math.min(0.85, optics.specular + 0.14)),
      }}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 left-1/2 h-6 w-3/4 -translate-x-1/2 rounded-full bg-sky-300/65 opacity-40 blur-xl transition-all duration-300 group-hover:scale-110 group-hover:opacity-85"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-[2px] h-[2px] rounded-full bg-gradient-to-r from-transparent via-white to-transparent"
        style={{ opacity: Math.min(1, 0.45 + optics.specular * 0.85) }}
      />
      <span
        aria-hidden="true"
        className="gx-specular pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}

/**
 * 2. TactileRimButton — Pure luminous 3D glass bevel with sweeping light reflection (zero black fill).
 */
export interface TactileRimButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  children: React.ReactNode;
}

export function TactileRimButton({
  children,
  className,
  onPointerMove,
  onPointerLeave,
  ...rest
}: TactileRimButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const {
    optics,
    reducedMotion,
    backdropFilter,
    effectiveFrost,
    magX,
    magY,
    handlePointerMove,
    handlePointerLeave,
  } = useLiveGlassButton(ref, 0.9, 5);

  return (
    <motion.button
      ref={ref}
      type="button"
      onPointerMove={(e) => {
        handlePointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        handlePointerLeave();
        onPointerLeave?.(e);
      }}
      whileHover={reducedMotion ? undefined : { scale: 1.05 }}
      whileTap={reducedMotion ? undefined : { scale: 0.92 }}
      transition={GLASS_SPRINGS.press}
      className={cn(
        "group relative isolate inline-flex h-13 cursor-pointer select-none items-center justify-center rounded-full px-9 text-base font-semibold tracking-tight text-[var(--gx-fg)] outline-none transition-[background-color,box-shadow] duration-200 focus-visible:ring-2 focus-visible:ring-[var(--gx-accent)]",
        className
      )}
      style={{
        x: reducedMotion ? 0 : magX,
        y: reducedMotion ? 0 : magY,
        backgroundColor: `rgb(var(--gx-surface-tint) / ${effectiveFrost})`,
        backdropFilter,
        WebkitBackdropFilter: backdropFilter,
        boxShadow: [
          "0 12px 28px -8px var(--gx-drop-shadow)",
          "0 0 0 1px rgba(255, 255, 255, 0.42)",
          "inset 0 2px 1.5px rgba(255, 255, 255, 0.88)",
          "inset 0 -2px 2px rgba(255, 255, 255, 0.35)",
          `inset 0 0 0 3px rgba(255, 255, 255, ${0.14 + optics.specular * 0.32})`,
        ].join(", "),
        ["--gx-spec-strength" as string]: String(optics.specular),
      }}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
      >
        <span className="absolute -left-full top-0 h-full w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[360%]" />
      </span>
      <span
        aria-hidden="true"
        className="gx-sheen pointer-events-none absolute inset-0 rounded-full"
        style={{ opacity: Math.min(1, 0.35 + optics.specular * 0.85) }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}

/**
 * 3. AuroraPillButton — Pure glass capsule with drifting pastel blue/pink/peach aurora glow.
 */
export interface AuroraPillButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  children: React.ReactNode;
}

export function AuroraPillButton({
  children,
  className,
  onPointerMove,
  onPointerLeave,
  ...rest
}: AuroraPillButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const {
    optics,
    reducedMotion,
    backdropFilter,
    effectiveFrost,
    magX,
    magY,
    handlePointerMove,
    handlePointerLeave,
  } = useLiveGlassButton(ref, 0.8, 5);

  const auraOpacity = Math.min(0.95, 0.4 + optics.specular * 0.75);

  return (
    <motion.button
      ref={ref}
      type="button"
      onPointerMove={(e) => {
        handlePointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        handlePointerLeave();
        onPointerLeave?.(e);
      }}
      whileHover={reducedMotion ? undefined : { scale: 1.045 }}
      whileTap={reducedMotion ? undefined : { scale: 0.95 }}
      transition={GLASS_SPRINGS.press}
      className={cn(
        "group relative isolate inline-flex h-13 cursor-pointer select-none items-center justify-center overflow-hidden rounded-full px-8 text-base font-semibold tracking-tight text-[var(--gx-fg)] outline-none transition-[background-color,box-shadow] duration-200 focus-visible:ring-2 focus-visible:ring-[var(--gx-accent)]",
        className
      )}
      style={{
        x: reducedMotion ? 0 : magX,
        y: reducedMotion ? 0 : magY,
        backgroundColor: `rgb(var(--gx-surface-tint) / ${effectiveFrost})`,
        backdropFilter,
        WebkitBackdropFilter: backdropFilter,
        boxShadow: [
          "0 14px 32px -10px rgba(99, 102, 241, 0.28)",
          "0 4px 12px -4px var(--gx-drop-shadow)",
          "inset 0 1px 1px var(--gx-rim-top)",
          "inset 0 0 0 1px var(--gx-border)",
        ].join(", "),
        ["--gx-spec-strength" as string]: String(optics.specular),
      }}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="gx-aurora-blob pointer-events-none absolute -right-4 -top-4 h-24 w-28 rounded-full blur-xl transition-opacity duration-500 group-hover:opacity-100"
        style={{
          opacity: auraOpacity,
          background:
            "radial-gradient(circle at 40% 40%, #38bdf8 0%, #818cf8 45%, transparent 72%)",
        }}
      />
      <span
        aria-hidden="true"
        className="gx-aurora-blob pointer-events-none absolute bottom-[-18px] right-10 h-20 w-24 rounded-full blur-xl transition-opacity duration-500 group-hover:opacity-100"
        style={{
          opacity: auraOpacity * 0.85,
          background:
            "radial-gradient(circle at 50% 50%, #f472b6 0%, #fdba74 52%, transparent 75%)",
          animationDelay: "-2.5s",
        }}
      />
      <span
        aria-hidden="true"
        className="gx-specular pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}

/**
 * 4. PrismRingButton — Pure crystal glass pill with spinning chromatic dispersion ring (ZERO black fill).
 */
export interface PrismRingButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  icon: React.ReactNode;
  label?: string;
}

export function PrismRingButton({
  icon,
  label,
  className,
  onPointerMove,
  onPointerLeave,
  ...rest
}: PrismRingButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const {
    optics,
    reducedMotion,
    backdropFilter,
    effectiveFrost,
    magX,
    magY,
    handlePointerMove,
    handlePointerLeave,
  } = useLiveGlassButton(ref, 0.78, 5);

  const ringGlow = Math.min(1, 0.45 + optics.dispersion * 0.75 + optics.specular * 0.35);

  return (
    <motion.button
      ref={ref}
      type="button"
      onPointerMove={(e) => {
        handlePointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        handlePointerLeave();
        onPointerLeave?.(e);
      }}
      whileHover={reducedMotion ? undefined : { scale: 1.045 }}
      whileTap={reducedMotion ? undefined : { scale: 0.95 }}
      transition={GLASS_SPRINGS.press}
      className={cn(
        "group relative isolate inline-flex h-15 cursor-pointer select-none items-center gap-3.5 rounded-full p-2 pr-7 text-base font-medium text-[var(--gx-fg)] outline-none transition-[background-color,box-shadow] duration-200 focus-visible:ring-2 focus-visible:ring-[var(--gx-accent)]",
        !label && "pr-2",
        className
      )}
      style={{
        x: reducedMotion ? 0 : magX,
        y: reducedMotion ? 0 : magY,
        backgroundColor: `rgb(var(--gx-surface-tint) / ${effectiveFrost})`,
        backdropFilter,
        WebkitBackdropFilter: backdropFilter,
        boxShadow: [
          "0 16px 36px -12px var(--gx-drop-shadow)",
          "inset 0 1px 0.5px var(--gx-rim-top)",
          "inset 0 -1px 0.5px var(--gx-rim-bottom)",
          "inset 0 0 0 1px var(--gx-border)",
        ].join(", "),
        ["--gx-spec-strength" as string]: String(optics.specular),
      }}
      {...rest}
    >
      {/* Pure translucent glass puck inside spinning rainbow prism ring */}
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
        <span
          aria-hidden="true"
          className="gx-prism-ring pointer-events-none absolute -inset-[3px] rounded-full blur-[6px] transition-opacity duration-300 group-hover:opacity-100"
          style={{ opacity: ringGlow }}
        />
        <span
          aria-hidden="true"
          className="gx-prism-ring pointer-events-none absolute -inset-[2px] rounded-full"
        />
        <span
          className="relative z-10 flex h-full w-full items-center justify-center rounded-full text-[var(--gx-fg)]"
          style={{
            background:
              "radial-gradient(circle at 35% 25%, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0.16) 65%, rgba(255,255,255,0.24) 100%)",
            backdropFilter: `blur(${Math.max(8, optics.blur)}px)`,
            WebkitBackdropFilter: `blur(${Math.max(8, optics.blur)}px)`,
            boxShadow:
              "inset 0 1px 1.5px rgba(255,255,255,0.8), inset 0 -1px 2px rgba(255,255,255,0.25)",
          }}
        >
          {icon}
        </span>
      </span>

      {label && <span className="relative z-10 tracking-tight">{label}</span>}
    </motion.button>
  );
}

/**
 * 5. GlassArrowPill — HorizonX-inspired ultra-clean glass CTA ("I want it! →") with smooth arrow glide.
 */
export interface GlassArrowPillProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  children: React.ReactNode;
}

export function GlassArrowPill({
  children,
  className,
  onPointerMove,
  ...rest
}: GlassArrowPillProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const { optics, reducedMotion, backdropFilter, effectiveFrost, handlePointerMove } =
    useLiveGlassButton(ref, 0.72);

  return (
    <motion.button
      ref={ref}
      type="button"
      onPointerMove={(e) => {
        handlePointerMove(e);
        onPointerMove?.(e);
      }}
      whileHover={reducedMotion ? undefined : { scale: 1.04, y: -1.5 }}
      whileTap={reducedMotion ? undefined : { scale: 0.95 }}
      transition={GLASS_SPRINGS.press}
      className={cn(
        "group relative isolate inline-flex h-13 cursor-pointer select-none items-center gap-2.5 overflow-hidden rounded-full px-7 text-base font-medium text-[var(--gx-fg)] outline-none transition-[background-color,box-shadow] duration-200 focus-visible:ring-2 focus-visible:ring-[var(--gx-accent)]",
        className
      )}
      style={{
        backgroundColor: `rgb(var(--gx-surface-tint) / ${effectiveFrost})`,
        backdropFilter,
        WebkitBackdropFilter: backdropFilter,
        boxShadow: [
          "0 14px 32px -12px var(--gx-drop-shadow)",
          "inset 0 1px 1px var(--gx-rim-top)",
          "inset 0 -1px 1px var(--gx-rim-bottom)",
          "inset 0 0 0 1px var(--gx-border)",
        ].join(", "),
        ["--gx-spec-strength" as string]: String(optics.specular),
      }}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="gx-specular pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span className="relative z-10">{children}</span>
      <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
    </motion.button>
  );
}

/**
 * 6. GlassFocusPill — iOS Liquid Glass Focus toggle pill with circular glowing icon badge.
 */
export interface GlassFocusPillProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onToggle?: () => void;
  className?: string;
}

export function GlassFocusPill({
  icon,
  label,
  active = false,
  onToggle,
  className,
}: GlassFocusPillProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const { optics, reducedMotion, backdropFilter, effectiveFrost, handlePointerMove } =
    useLiveGlassButton(ref, active ? 1.1 : 0.72);

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onToggle}
      onPointerMove={handlePointerMove}
      whileHover={reducedMotion ? undefined : { scale: 1.03, y: -1 }}
      whileTap={reducedMotion ? undefined : { scale: 0.95 }}
      transition={GLASS_SPRINGS.press}
      className={cn(
        "group relative isolate inline-flex h-14 cursor-pointer select-none items-center gap-3 overflow-hidden rounded-full pl-2.5 pr-5 text-sm font-medium text-[var(--gx-fg)] outline-none transition-[background-color,box-shadow] duration-200 focus-visible:ring-2 focus-visible:ring-[var(--gx-accent)]",
        className
      )}
      style={{
        backgroundColor: `rgb(var(--gx-surface-tint) / ${effectiveFrost})`,
        backdropFilter,
        WebkitBackdropFilter: backdropFilter,
        boxShadow: [
          "0 14px 30px -10px var(--gx-drop-shadow)",
          "inset 0 1px 1px var(--gx-rim-top)",
          "inset 0 -1px 1px var(--gx-rim-bottom)",
          "inset 0 0 0 1px var(--gx-border)",
        ].join(", "),
        ["--gx-spec-strength" as string]: String(optics.specular),
      }}
    >
      <span
        className={cn(
          "relative z-10 flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300",
          active
            ? "bg-white/85 text-indigo-600 shadow-[0_0_16px_rgba(255,255,255,0.75)]"
            : "bg-white/25 text-[var(--gx-fg)]"
        )}
      >
        {icon}
      </span>
      <span className="relative z-10 flex-1 text-left">{label}</span>
      <ChevronsUpDown className="relative z-10 h-3.5 w-3.5 opacity-65" />
    </motion.button>
  );
}

/**
 * 7. GlassIconOrb — Circular pure Liquid Glass Control Center button.
 */
export interface GlassIconOrbProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function GlassIconOrb({
  icon,
  label,
  active = false,
  onClick,
  className,
}: GlassIconOrbProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const { optics, reducedMotion, backdropFilter, effectiveFrost, handlePointerMove } =
    useLiveGlassButton(ref, active ? 1.35 : 0.72);

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      whileHover={reducedMotion ? undefined : { scale: 1.09, y: -2 }}
      whileTap={reducedMotion ? undefined : { scale: 0.9 }}
      transition={GLASS_SPRINGS.press}
      className={cn(
        "group relative isolate flex h-14 w-14 cursor-pointer select-none items-center justify-center overflow-hidden rounded-full outline-none transition-[background-color,box-shadow,color] duration-250 focus-visible:ring-2 focus-visible:ring-[var(--gx-accent)]",
        active ? "text-slate-900" : "text-[var(--gx-fg)]",
        className
      )}
      style={{
        backgroundColor: active
          ? "rgba(255, 255, 255, 0.82)"
          : `rgb(var(--gx-surface-tint) / ${effectiveFrost})`,
        backdropFilter,
        WebkitBackdropFilter: backdropFilter,
        boxShadow: active
          ? "0 10px 26px -6px rgba(255,255,255,0.55), inset 0 1px 1px #ffffff"
          : [
              "0 12px 28px -10px var(--gx-drop-shadow)",
              "inset 0 1px 1px var(--gx-rim-top)",
              "inset 0 -1px 1px var(--gx-rim-bottom)",
              "inset 0 0 0 1px var(--gx-border)",
            ].join(", "),
        ["--gx-spec-strength" as string]: String(optics.specular),
      }}
    >
      <span
        aria-hidden="true"
        className="gx-specular pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span className="relative z-10">{icon}</span>
    </motion.button>
  );
}

/**
 * 8. GlassVerticalSlider — Interactive iOS Control Center vertical glass pill (Brightness / Volume).
 */
export interface GlassVerticalSliderProps {
  value: number;
  onChange: (value: number) => void;
  icon: React.ReactNode;
  label: string;
  className?: string;
}

export function GlassVerticalSlider({
  value,
  onChange,
  icon,
  label,
  className,
}: GlassVerticalSliderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);
  const smoothVal = useSpring(value, GLASS_SPRINGS.liquid);
  const fillHeight = useTransform(smoothVal, (v) => `${v}%`);

  useEffect(() => {
    smoothVal.set(value);
  }, [value, smoothVal]);

  const updateFromClientY = (clientY: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = 1 - (clientY - rect.top) / rect.height;
    const clamped = Math.max(0, Math.min(100, Math.round(pct * 100)));
    onChange(clamped);
  };

  return (
    <GlassSurface
      ref={trackRef}
      radius={28}
      className={cn(
        "relative h-36 w-14 cursor-ns-resize select-none touch-none overflow-hidden",
        className
      )}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientY(e.clientY);
      }}
      onPointerMove={(e) => {
        if (dragging.current) updateFromClientY(e.clientY);
      }}
      onPointerUp={(e) => {
        dragging.current = false;
        e.currentTarget.releasePointerCapture(e.pointerId);
      }}
      role="slider"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    >
      {/* Liquid spring rising glass fill */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0"
        style={{
          height: fillHeight,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.44) 100%)",
          boxShadow: "inset 0 1px 0.5px rgba(255,255,255,0.95)",
        }}
      />
      <div className="pointer-events-none relative z-10 flex h-full w-full flex-col items-center justify-end pb-3.5 text-[var(--gx-fg)]">
        <span className={cn(value > 28 ? "text-slate-900" : "text-[var(--gx-fg)]")}>
          {icon}
        </span>
      </div>
    </GlassSurface>
  );
}
