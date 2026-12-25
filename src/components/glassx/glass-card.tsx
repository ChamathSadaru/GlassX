"use client";

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface, type GlassSurfaceProps } from "./glass-surface";

export interface GlassCardProps extends GlassSurfaceProps {
  /** Enable silky 3D magnetic tilt on hover */
  tilt?: boolean;
  /** Maximum tilt angle in degrees */
  maxTilt?: number;
}

export function GlassCard({
  children,
  className,
  contentClassName,
  radius = 28,
  tilt = true,
  maxTilt = 6,
  ...rest
}: GlassCardProps) {
  const { reducedMotion } = useGlassX();
  const enableTilt = tilt && !reducedMotion;

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rotateX = useSpring(
    useTransform(my, [0, 1], [maxTilt, -maxTilt]),
    GLASS_SPRINGS.tilt
  );
  const rotateY = useSpring(
    useTransform(mx, [0, 1], [-maxTilt, maxTilt]),
    GLASS_SPRINGS.tilt
  );

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        perspective: 1000,
        rotateX: enableTilt ? rotateX : 0,
        rotateY: enableTilt ? rotateY : 0,
        transformStyle: "preserve-3d",
      }}
      whileHover={reducedMotion ? undefined : { y: -2 }}
      transition={GLASS_SPRINGS.tilt}
      className={cn("h-full", className)}
    >
      <GlassSurface
        radius={radius}
        className="h-full"
        contentClassName={cn("p-6", contentClassName)}
        {...rest}
      >
        {children}
      </GlassSurface>
    </motion.div>
  );
}
