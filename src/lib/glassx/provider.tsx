"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { MotionConfig } from "motion/react";
import { detectGlassTier, prefersReducedMotion } from "./browser";
import { getDisplacementMapUrl } from "./displacement";
import {
  DEFAULT_OPTICS,
  MATERIAL_PRESETS,
  type GlassMaterial,
  type GlassOptics,
  type GlassTier,
} from "./types";

interface RegisteredFilter {
  id: string;
  width: number;
  height: number;
  radius: number;
  bezel: number;
  scale: number;
  dispersion: number;
  mapUrl: string;
}

interface GlassXContextValue {
  material: GlassMaterial;
  setMaterial: (m: GlassMaterial) => void;
  optics: GlassOptics;
  setOptics: (next: Partial<GlassOptics>) => void;
  resetOptics: () => void;
  tier: GlassTier;
  reducedMotion: boolean;
  adaptivePerformance: boolean;
  setAdaptivePerformance: (v: boolean) => void;
  registerFilter: (params: {
    width: number;
    height: number;
    radius: number;
    bezel: number;
    scale: number;
    dispersion: number;
  }) => string;
}

const GlassXContext = createContext<GlassXContextValue | null>(null);

export interface GlassXProviderProps {
  children: React.ReactNode;
  defaultMaterial?: GlassMaterial;
  defaultOptics?: Partial<GlassOptics>;
  adaptivePerformance?: boolean;
}

export function GlassXProvider({
  children,
  defaultMaterial = "ios-clear",
  defaultOptics,
  adaptivePerformance: initialAdaptive = true,
}: GlassXProviderProps) {
  const [material, setMaterialState] = useState<GlassMaterial>(defaultMaterial);
  const [optics, setOpticsState] = useState<GlassOptics>({
    ...DEFAULT_OPTICS,
    ...MATERIAL_PRESETS[defaultMaterial],
    ...defaultOptics,
  });
  const [tier, setTier] = useState<GlassTier>("frost");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [adaptivePerformance, setAdaptivePerformance] = useState(initialAdaptive);
  const [filters, setFilters] = useState<RegisteredFilter[]>([]);
  const filterMapRef = useRef<Map<string, RegisteredFilter>>(new Map());

  useEffect(() => {
    setTier(detectGlassTier());
    setReducedMotion(prefersReducedMotion());

    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq?.addEventListener?.("change", onChange);
    return () => mq?.removeEventListener?.("change", onChange);
  }, []);

  const setMaterial = useCallback((next: GlassMaterial) => {
    setMaterialState(next);
    setOpticsState((prev) => ({
      ...prev,
      ...MATERIAL_PRESETS[next],
    }));
  }, []);

  const setOptics = useCallback((partial: Partial<GlassOptics>) => {
    setOpticsState((prev) => ({ ...prev, ...partial }));
  }, []);

  const resetOptics = useCallback(() => {
    setMaterialState(defaultMaterial);
    setOpticsState({
      ...DEFAULT_OPTICS,
      ...MATERIAL_PRESETS[defaultMaterial],
      ...defaultOptics,
    });
  }, [defaultMaterial, defaultOptics]);

  const registerFilter = useCallback(
    (params: {
      width: number;
      height: number;
      radius: number;
      bezel: number;
      scale: number;
      dispersion: number;
    }): string => {
      if (typeof document === "undefined" || tier !== "refraction") return "";

      const w = Math.max(32, Math.min(512, Math.round(params.width / 32) * 32));
      const h = Math.max(32, Math.min(512, Math.round(params.height / 32) * 32));
      const r = Math.max(4, Math.round(params.radius / 4) * 4);
      const b = Math.max(8, Math.round(params.bezel / 4) * 4);
      const s = Math.max(0, Math.round(params.scale / 4) * 4);
      const d =
        adaptivePerformance && reducedMotion
          ? 0
          : Math.max(0, Math.round(params.dispersion * 5) / 5);

      if (s <= 0) return "";

      const id = `gx-f-${w}x${h}-r${r}-b${b}-s${s}-d${String(d).replace(".", "_")}`;
      if (filterMapRef.current.has(id)) {
        return id;
      }

      const mapUrl = getDisplacementMapUrl({
        width: w,
        height: h,
        radius: r,
        bezel: b,
      });

      if (!mapUrl) return "";

      // Cap active SVG filters so DOM defs stay lightweight during slider drags
      if (filterMapRef.current.size >= 14) {
        const oldest = filterMapRef.current.keys().next().value;
        if (oldest) filterMapRef.current.delete(oldest);
      }

      const entry: RegisteredFilter = {
        id,
        width: w,
        height: h,
        radius: r,
        bezel: b,
        scale: s,
        dispersion: d,
        mapUrl,
      };

      filterMapRef.current.set(id, entry);
      // Defer state flush so registering inside render/effects never warns
      queueMicrotask(() => {
        setFilters(Array.from(filterMapRef.current.values()));
      });

      return id;
    },
    [tier, adaptivePerformance, reducedMotion]
  );

  const value = useMemo<GlassXContextValue>(
    () => ({
      material,
      setMaterial,
      optics,
      setOptics,
      resetOptics,
      tier,
      reducedMotion,
      adaptivePerformance,
      setAdaptivePerformance,
      registerFilter,
    }),
    [
      material,
      setMaterial,
      optics,
      setOptics,
      resetOptics,
      tier,
      reducedMotion,
      adaptivePerformance,
      registerFilter,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <GlassXContext.Provider value={value}>
        {children}
        {/* Single shared hidden SVG filter registry */}
      {tier === "refraction" && filters.length > 0 && (
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 h-0 w-0 overflow-hidden"
          width="0"
          height="0"
        >
          <defs>
            {filters.map((f) => {
              const rgbShift = f.dispersion * 6;
              return (
                <filter
                  key={f.id}
                  id={f.id}
                  x="-15%"
                  y="-15%"
                  width="130%"
                  height="130%"
                  colorInterpolationFilters="sRGB"
                >
                  <feImage
                    href={f.mapUrl}
                    result="dispMap"
                    preserveAspectRatio="none"
                  />
                  {f.dispersion > 0.02 ? (
                    <>
                      <feDisplacementMap
                        in="SourceGraphic"
                        in2="dispMap"
                        scale={f.scale + rgbShift}
                        xChannelSelector="R"
                        yChannelSelector="G"
                        result="dispR"
                      />
                      <feColorMatrix
                        in="dispR"
                        type="matrix"
                        values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                        result="chR"
                      />
                      <feDisplacementMap
                        in="SourceGraphic"
                        in2="dispMap"
                        scale={f.scale}
                        xChannelSelector="R"
                        yChannelSelector="G"
                        result="dispG"
                      />
                      <feColorMatrix
                        in="dispG"
                        type="matrix"
                        values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
                        result="chG"
                      />
                      <feDisplacementMap
                        in="SourceGraphic"
                        in2="dispMap"
                        scale={Math.max(0, f.scale - rgbShift)}
                        xChannelSelector="R"
                        yChannelSelector="G"
                        result="dispB"
                      />
                      <feColorMatrix
                        in="dispB"
                        type="matrix"
                        values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
                        result="chB"
                      />
                      <feBlend in="chR" in2="chG" mode="screen" result="rg" />
                      <feBlend in="rg" in2="chB" mode="screen" />
                    </>
                  ) : (
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="dispMap"
                      scale={f.scale}
                      xChannelSelector="R"
                      yChannelSelector="G"
                    />
                  )}
                </filter>
              );
            })}
          </defs>
        </svg>
      )}
      </GlassXContext.Provider>
    </MotionConfig>
  );
}

export function useGlassX(): GlassXContextValue {
  const ctx = useContext(GlassXContext);
  if (!ctx) {
    throw new Error("useGlassX must be used inside <GlassXProvider>.");
  }
  return ctx;
}
