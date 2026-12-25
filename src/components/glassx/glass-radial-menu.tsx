"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Box, Image as ImageIcon, Paperclip, Plus, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface } from "./glass-surface";

export interface GlassRadialAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  glow: string;
  angle: number;
}

const DEFAULT_ACTIONS: GlassRadialAction[] = [
  {
    id: "ai",
    label: "Magic",
    icon: <Sparkles className="h-5 w-5" />,
    glow: "radial-gradient(circle at 30% 30%, rgba(253,230,138,0.88), rgba(249,168,212,0.78) 45%, rgba(165,180,252,0.68) 80%)",
    angle: -145,
  },
  {
    id: "attach",
    label: "Attach",
    icon: <Paperclip className="h-5 w-5" />,
    glow: "radial-gradient(circle at 35% 35%, rgba(244,114,182,0.88), rgba(253,224,71,0.75) 45%, rgba(103,232,249,0.72) 82%)",
    angle: -90,
  },
  {
    id: "model",
    label: "3D Block",
    icon: <Box className="h-5 w-5" />,
    glow: "radial-gradient(circle at 35% 35%, rgba(103,232,249,0.88), rgba(165,180,252,0.78) 50%, rgba(255,255,255,0.6) 85%)",
    angle: -35,
  },
  {
    id: "media",
    label: "Media",
    icon: <ImageIcon className="h-5 w-5" />,
    glow: "radial-gradient(circle at 35% 35%, rgba(110,231,183,0.88), rgba(56,189,248,0.76) 50%, rgba(224,231,255,0.6) 85%)",
    angle: 20,
  },
];

export interface GlassRadialMenuProps {
  actions?: GlassRadialAction[];
  className?: string;
  defaultOpen?: boolean;
}

/**
 * Iridescent holographic glass radial menu — unified with GlassX live optics.
 */
export function GlassRadialMenu({
  actions = DEFAULT_ACTIONS,
  className,
  defaultOpen = true,
}: GlassRadialMenuProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [hovered, setHovered] = useState<string | null>("attach");
  const { reducedMotion } = useGlassX();

  const radius = 92;

  return (
    <div
      className={cn(
        "relative flex h-56 w-full items-end justify-center pb-5",
        className
      )}
    >
      {/* Subtle architectural concentric guides */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 h-28 w-28 rounded-full border border-dashed border-[var(--gx-border)] opacity-70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-11 h-52 w-52 rounded-full border border-[var(--gx-border)] opacity-40"
      />

      {/* Fan-out iridescent glass tiles */}
      <AnimatePresence>
        {open &&
          actions.map((action, idx) => {
            const rad = (action.angle * Math.PI) / 180;
            const tx = Math.cos(rad) * radius;
            const ty = Math.sin(rad) * radius;
            const isHovered = hovered === action.id;

            return (
              <motion.div
                key={action.id}
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: 0, y: 0, scale: 0.4 }
                }
                animate={
                  reducedMotion
                    ? { opacity: 1, x: tx, y: ty }
                    : {
                        opacity: 1,
                        x: tx,
                        y: ty,
                        scale: isHovered ? 1.14 : 1,
                      }
                }
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: 0, y: 0, scale: 0.4 }
                }
                transition={{
                  ...GLASS_SPRINGS.pill,
                  delay: open ? idx * 0.035 : 0,
                }}
                className="absolute bottom-5"
              >
                <GlassSurface
                  radius={20}
                  className="h-16 w-16"
                  style={
                    isHovered
                      ? {
                          boxShadow:
                            "0 14px 32px -6px rgba(244, 114, 182, 0.5), 0 4px 16px -4px rgba(56, 189, 248, 0.45), inset 0 2px 1px rgba(255,255,255,0.95)",
                        }
                      : undefined
                  }
                >
                  <button
                    type="button"
                    aria-label={action.label}
                    title={action.label}
                    onMouseEnter={() => setHovered(action.id)}
                    onMouseLeave={() => setHovered(null)}
                    className={cn(
                      "relative flex h-full w-full cursor-pointer items-center justify-center rounded-[20px] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-pink-400",
                      isHovered ? "text-slate-900" : "text-[var(--gx-fg)]"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[20px] transition-opacity duration-300"
                      style={{
                        background: action.glow,
                        opacity: isHovered ? 0.92 : 0,
                      }}
                    />
                    <span className="relative z-10">{action.icon}</span>
                  </button>
                </GlassSurface>
              </motion.div>
            );
          })}
      </AnimatePresence>

      {/* Center Trigger Pill */}
      <GlassSurface radius={999} refract={false} className="relative z-10 h-12 w-12">
        <motion.button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close radial menu" : "Open radial menu"}
          whileHover={reducedMotion ? undefined : { scale: 1.08 }}
          whileTap={reducedMotion ? undefined : { scale: 0.92 }}
          animate={{ rotate: open ? 45 : 0 }}
          transition={GLASS_SPRINGS.press}
          className="flex h-full w-full cursor-pointer items-center justify-center rounded-full text-[var(--gx-fg)] outline-none"
        >
          <Plus className="h-5 w-5" />
        </motion.button>
      </GlassSurface>
    </div>
  );
}
