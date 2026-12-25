"use client";

import React, { useMemo, useRef } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX, type GlassMaterial } from "@/lib/glassx";

export interface GlassButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  children?: React.ReactNode;
  variant?: "glass" | "accent" | "danger" | "ghost";
  size?: "sm" | "md" | "lg" | "icon";
  material?: GlassMaterial;
  loading?: boolean;
  specularFollow?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<GlassButtonProps["size"]>, string> = {
  sm: "h-9 px-3.5 text-sm gap-1.5 rounded-full",
  md: "h-11 px-5 text-sm font-medium gap-2 rounded-full",
  lg: "h-13 px-7 text-base font-medium gap-2.5 rounded-full",
  icon: "h-11 w-11 rounded-full p-0 justify-center",
};

export const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  function GlassButton(
    {
      children,
      className,
      variant = "glass",
      size = "md",
      loading = false,
      disabled,
      specularFollow = true,
      style,
      onPointerMove,
      ...rest
    },
    ref
  ) {
    const btnRef = useRef<HTMLButtonElement | null>(null);
    const { optics, tier, reducedMotion } = useGlassX();

    const setRefs = (node: HTMLButtonElement | null) => {
      btnRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };

    const isGlass = variant === "glass";
    const isSolid = variant === "accent" || variant === "danger";

    const effectiveFrost =
      tier === "frost" ? Math.min(0.65, optics.frost + 0.06) : optics.frost;

    const glassBackdrop = useMemo(() => {
      if (tier === "clear") return "none";
      const parts: string[] = [];
      if (optics.blur > 0) parts.push(`blur(${optics.blur}px)`);
      parts.push(`saturate(${optics.saturation})`);
      return parts.join(" ");
    }, [tier, optics.blur, optics.saturation]);

    const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
      if (specularFollow && btnRef.current) {
        const rect = btnRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        btnRef.current.style.setProperty("--gx-mx", `${x.toFixed(1)}%`);
        btnRef.current.style.setProperty("--gx-my", `${y.toFixed(1)}%`);
      }
      onPointerMove?.(e);
    };

    return (
      <motion.button
        ref={setRefs}
        type="button"
        disabled={disabled || loading}
        onPointerMove={handlePointerMove}
        whileHover={
          reducedMotion || disabled || loading
            ? undefined
            : { scale: 1.03, y: -1 }
        }
        whileTap={
          reducedMotion || disabled || loading
            ? undefined
            : { scale: 0.94, y: 0.5 }
        }
        transition={GLASS_SPRINGS.press}
        className={cn(
          "group relative isolate inline-flex cursor-pointer select-none items-center justify-center overflow-hidden whitespace-nowrap font-medium outline-none transition-[box-shadow,opacity,color,background-color] duration-200 focus-visible:ring-2 focus-visible:ring-[var(--gx-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:pointer-events-none disabled:opacity-50",
          SIZE_CLASSES[size],
          isGlass && "text-[var(--gx-fg)]",
          variant === "accent" &&
            "text-[var(--gx-accent-fg)] shadow-[0_10px_28px_-8px_var(--gx-accent-glow)]",
          variant === "danger" &&
            "text-[var(--gx-danger-fg)] shadow-[0_10px_28px_-8px_rgba(255,59,48,0.45)]",
          variant === "ghost" &&
            "bg-transparent text-[var(--gx-fg)] hover:bg-white/12 dark:hover:bg-white/10",
          className
        )}
        style={{
          ...(isGlass && {
            backdropFilter: glassBackdrop,
            WebkitBackdropFilter: glassBackdrop,
            backgroundColor: `rgb(var(--gx-surface-tint) / ${effectiveFrost})`,
            boxShadow: [
              "0 8px 22px -8px var(--gx-drop-shadow)",
              "inset 0 1px 0.5px 0 var(--gx-rim-top)",
              "inset 0 -1px 0.5px 0 var(--gx-rim-bottom)",
              "inset 0 0 0 1px var(--gx-border)",
              `inset 0 6px 14px -8px rgba(255,255,255,${optics.specular * 0.65})`,
            ].join(", "),
          }),
          ...(variant === "accent" && {
            backdropFilter: glassBackdrop,
            WebkitBackdropFilter: glassBackdrop,
            background:
              "linear-gradient(180deg, rgba(56, 152, 255, 0.44) 0%, rgba(37, 99, 235, 0.34) 100%)",
            boxShadow: [
              "0 10px 28px -8px var(--gx-accent-glow)",
              "inset 0 1px 1px rgba(255, 255, 255, 0.72)",
              "inset 0 -1px 1px rgba(147, 197, 253, 0.35)",
              "inset 0 0 0 1px rgba(147, 197, 253, 0.55)",
            ].join(", "),
          }),
          ...(variant === "danger" && {
            backdropFilter: glassBackdrop,
            WebkitBackdropFilter: glassBackdrop,
            background:
              "linear-gradient(180deg, rgba(255, 69, 58, 0.42) 0%, rgba(225, 29, 72, 0.32) 100%)",
            boxShadow: [
              "0 10px 28px -8px rgba(255, 59, 48, 0.42)",
              "inset 0 1px 1px rgba(255, 255, 255, 0.65)",
              "inset 0 -1px 1px rgba(253, 164, 175, 0.32)",
              "inset 0 0 0 1px rgba(253, 164, 175, 0.52)",
            ].join(", "),
          }),
          ["--gx-spec-strength" as string]: String(
            isSolid ? 0.22 : Math.min(0.65, optics.specular)
          ),
          ...style,
        }}
        {...rest}
      >
        {(isGlass || isSolid) && specularFollow && (
          <span
            aria-hidden="true"
            className="gx-specular pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
        {isGlass && (
          <span
            aria-hidden="true"
            className="gx-sheen pointer-events-none absolute inset-0 rounded-full"
            style={{ opacity: Math.min(1, 0.35 + optics.specular * 0.9) }}
          />
        )}
        <span className="relative z-10 inline-flex items-center justify-center gap-2">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {children}
        </span>
      </motion.button>
    );
  }
);
