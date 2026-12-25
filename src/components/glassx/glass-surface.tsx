"use client";

import React, {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";
import {
  MATERIAL_PRESETS,
  useGlassX,
  type GlassMaterial,
  type GlassOptics,
} from "@/lib/glassx";

export interface GlassSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Override global material preset */
  material?: GlassMaterial;
  /** Fine-grained optic overrides */
  optics?: Partial<GlassOptics>;
  /** Corner radius in px (used for both CSS & displacement map) */
  radius?: number;
  /** Interactive cursor specular highlight */
  specularFollow?: boolean;
  /** Enable live SVG refraction filter on Chromium (use on primary floating surfaces) */
  refract?: boolean;
  /** Extra tint boost on non-refraction browsers so text stays readable */
  contrastGuard?: boolean;
  /** Optional inner padding wrapper class */
  contentClassName?: string;
  /** Automatically turns all nested content into an exact 1:1 shimmering Liquid Glass skeleton */
  loading?: boolean;
}

export const GlassSurface = React.forwardRef<HTMLDivElement, GlassSurfaceProps>(
  function GlassSurface(
    {
      children,
      className,
      contentClassName,
      style,
      material: materialOverride,
      optics: opticsOverride,
      radius = 24,
      specularFollow = true,
      refract = false,
      contrastGuard = true,
      loading = false,
      onPointerMove,
      ...rest
    },
    forwardedRef
  ) {
    const localRef = useRef<HTMLDivElement | null>(null);
    const { optics: globalOptics, tier, registerFilter } = useGlassX();
    const [size, setSize] = useState({ width: 0, height: 0 });

    const setRefs = (node: HTMLDivElement | null) => {
      localRef.current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    const resolvedOptics = useMemo<GlassOptics>(() => {
      const preset = materialOverride ? MATERIAL_PRESETS[materialOverride] : {};
      return {
        ...globalOptics,
        ...preset,
        ...opticsOverride,
      };
    }, [globalOptics, materialOverride, opticsOverride]);

    // Defer expensive SVG displacement filter updates so sliders stay 60/120fps
    const deferredRefraction = useDeferredValue(resolvedOptics.refraction);
    const deferredBezel = useDeferredValue(resolvedOptics.bezel);
    const deferredDispersion = useDeferredValue(resolvedOptics.dispersion);

    useEffect(() => {
      const el = localRef.current;
      if (!el || !refract) return;

      const update = () => {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setSize((prev) => {
            const nw = Math.round(rect.width / 16) * 16;
            const nh = Math.round(rect.height / 16) * 16;
            return prev.width === nw && prev.height === nh
              ? prev
              : { width: nw, height: nh };
          });
        }
      };

      update();
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }, [refract]);

    const filterId = useMemo(() => {
      if (
        !refract ||
        tier !== "refraction" ||
        deferredRefraction <= 0 ||
        size.width < 24 ||
        size.height < 24
      ) {
        return "";
      }
      return registerFilter({
        width: size.width,
        height: size.height,
        radius,
        bezel: deferredBezel,
        scale: deferredRefraction,
        dispersion: deferredDispersion,
      });
    }, [
      refract,
      tier,
      deferredRefraction,
      deferredBezel,
      deferredDispersion,
      size.width,
      size.height,
      radius,
      registerFilter,
    ]);

    const effectiveFrost =
      contrastGuard && tier === "frost"
        ? Math.min(0.7, resolvedOptics.frost + 0.06)
        : resolvedOptics.frost;

    const effectiveBlur =
      tier === "clear" ? 0 : Math.max(0, resolvedOptics.blur);

    const backdropFilter = useMemo(() => {
      if (tier === "clear") return "none";
      const parts: string[] = [];
      if (filterId) parts.push(`url(#${filterId})`);
      if (effectiveBlur > 0) parts.push(`blur(${effectiveBlur}px)`);
      parts.push(`saturate(${resolvedOptics.saturation})`);
      return parts.join(" ");
    }, [tier, filterId, effectiveBlur, resolvedOptics.saturation]);

    // Pure DOM CSS var update — ZERO React re-renders on hover/move!
    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (specularFollow && localRef.current) {
        const rect = localRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        localRef.current.style.setProperty("--gx-mx", `${x.toFixed(1)}%`);
        localRef.current.style.setProperty("--gx-my", `${y.toFixed(1)}%`);
      }
      onPointerMove?.(e);
    };

    return (
      <div
        ref={setRefs}
        data-gx-loading={loading ? "true" : undefined}
        aria-busy={loading || undefined}
        onPointerMove={handlePointerMove}
        className={cn(
          "gx-surface-root gx-crystal-rim group/gx relative isolate transition-[box-shadow,border-color,background-color] duration-200 ease-out",
          className
        )}
        style={{
          borderRadius: `${radius}px`,
          backdropFilter,
          WebkitBackdropFilter: backdropFilter,
          backgroundColor: `rgb(var(--gx-surface-tint) / ${effectiveFrost})`,
          boxShadow: [
            `0 16px 38px -14px var(--gx-drop-shadow)`,
            `inset 0 1px 0.5px 0 var(--gx-rim-top)`,
            `inset 0 -1px 0.5px 0 var(--gx-rim-bottom)`,
            `inset 0 0 0 1px var(--gx-border)`,
            `inset 0 8px 20px -10px rgba(255, 255, 255, ${resolvedOptics.specular * 0.65})`,
          ].join(", "),
          ["--gx-spec-strength" as string]: String(resolvedOptics.specular),
          ["--gx-rim-opacity" as string]: String(
            Math.min(1, 0.45 + resolvedOptics.specular * 0.7)
          ),
          ...style,
        }}
        {...rest}
      >
        {/* Subtle top-down liquid sheen scaled by specular */}
        <span
          aria-hidden="true"
          className="gx-sheen pointer-events-none absolute inset-0 z-0 transition-opacity duration-200"
          style={{
            borderRadius: `${radius}px`,
            opacity: Math.min(1, 0.35 + resolvedOptics.specular * 0.9),
          }}
        />

        {/* Cursor-following specular highlight (pure CSS hover, zero re-renders) */}
        {specularFollow && (
          <span
            aria-hidden="true"
            className="gx-specular pointer-events-none absolute inset-0 z-0 opacity-30 transition-opacity duration-300 group-hover/gx:opacity-100"
            style={{ borderRadius: `${radius}px` }}
          />
        )}

        {/* Content layer */}
        <div className={cn("relative z-10 h-full w-full", contentClassName)}>
          {children}
        </div>
      </div>
    );
  }
);

/**
 * MotionGlassSurface — Renders Framer Motion animations directly on the SAME DOM node
 * that owns `backdrop-filter`. This completely eliminates the Chromium compositor bug
 * where child `backdrop-filter` appears transparent until a parent motion.div finishes animating.
 */
export interface MotionGlassSurfaceProps
  extends Omit<HTMLMotionProps<"div">, "children"> {
  children?: React.ReactNode;
  radius?: number;
  contentClassName?: string;
  material?: GlassMaterial;
  optics?: Partial<GlassOptics>;
}

export function MotionGlassSurface({
  children,
  className,
  contentClassName,
  style,
  radius = 24,
  material: materialOverride,
  optics: opticsOverride,
  ...rest
}: MotionGlassSurfaceProps) {
  const { optics: globalOptics, tier } = useGlassX();

  const resolvedOptics = useMemo<GlassOptics>(() => {
    const preset = materialOverride ? MATERIAL_PRESETS[materialOverride] : {};
    return {
      ...globalOptics,
      ...preset,
      ...opticsOverride,
    };
  }, [globalOptics, materialOverride, opticsOverride]);

  const effectiveFrost =
    tier === "frost"
      ? Math.min(0.7, resolvedOptics.frost + 0.06)
      : resolvedOptics.frost;

  const effectiveBlur =
    tier === "clear" ? 0 : Math.max(12, resolvedOptics.blur);

  const backdropFilter =
    tier === "clear"
      ? "none"
      : `blur(${effectiveBlur}px) saturate(${resolvedOptics.saturation})`;

  return (
    <motion.div
      className={cn(
        "gx-surface-root gx-crystal-rim relative isolate",
        className
      )}
      style={{
        borderRadius: `${radius}px`,
        backdropFilter,
        WebkitBackdropFilter: backdropFilter,
        backgroundColor: `rgb(var(--gx-surface-tint) / ${effectiveFrost})`,
        boxShadow: [
          "0 20px 44px -14px var(--gx-drop-shadow)",
          "inset 0 1px 0.5px 0 var(--gx-rim-top)",
          "inset 0 -1px 0.5px 0 var(--gx-rim-bottom)",
          "inset 0 0 0 1px var(--gx-border)",
          `inset 0 8px 20px -10px rgba(255, 255, 255, ${resolvedOptics.specular * 0.65})`,
        ].join(", "),
        ["--gx-rim-opacity" as string]: String(
          Math.min(1, 0.45 + resolvedOptics.specular * 0.7)
        ),
        ...style,
      }}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="gx-sheen pointer-events-none absolute inset-0 z-0"
        style={{
          borderRadius: `${radius}px`,
          opacity: Math.min(1, 0.35 + resolvedOptics.specular * 0.9),
        }}
      />
      <div className={cn("relative z-10 h-full w-full", contentClassName)}>
        {children}
      </div>
    </motion.div>
  );
}
