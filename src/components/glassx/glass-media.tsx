"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface } from "./glass-surface";

/**
 * 1. GlassScrollArea — Custom Liquid Glass Scrollbar container.
 * Uses a floating spring-animated crystal glass thumb rail synced to Live Optics Lab.
 */
export interface GlassScrollAreaProps {
  children: React.ReactNode;
  height?: number;
  className?: string;
}

export function GlassScrollArea({
  children,
  height = 240,
  className,
}: GlassScrollAreaProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ container: scrollRef });
  const smoothProgress = useSpring(scrollYProgress, GLASS_SPRINGS.liquid);
  const thumbHeight = 56;
  const maxTravel = Math.max(24, height - 32 - thumbHeight);
  const thumbY = useTransform(smoothProgress, [0, 1], [0, maxTravel]);

  return (
    <GlassSurface
      radius={26}
      specularFollow={false}
      className={cn("relative overflow-hidden", className)}
    >
      <div
        ref={scrollRef}
        style={{ height: `${height}px` }}
        className="gx-no-scrollbar overflow-y-auto p-4 pr-7"
      >
        {children}
      </div>

      {/* Floating Liquid Glass Scrollbar Rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-2.5 top-4 w-2 rounded-full bg-white/12 ring-1 ring-inset ring-white/20"
      >
        <motion.div
          style={{ y: thumbY, height: `${thumbHeight}px` }}
          className="w-full rounded-full"
        >
          <span
            className="block h-full w-full rounded-full"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.45) 55%, rgba(255,255,255,0.82) 100%)",
              boxShadow:
                "0 2px 10px rgba(255,255,255,0.45), inset 0 1px 1px #ffffff",
            }}
          />
        </motion.div>
      </div>
    </GlassSurface>
  );
}

/**
 * 1b. GlassPageScrollbar — Full-page floating Liquid Glass scrollbar rail.
 * Replaces the native browser scrollbar with a draggable, spring-animated crystal pill thumb.
 */
export function GlassPageScrollbar() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);
  const [trackHeight, setTrackHeight] = useState(400);
  const [scrollable, setScrollable] = useState(true);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, GLASS_SPRINGS.liquid);

  const thumbHeight = 76;
  const maxTravel = Math.max(24, trackHeight - thumbHeight);
  const thumbY = useTransform(smoothProgress, [0, 1], [0, maxTravel]);

  useEffect(() => {
    const measure = () => {
      if (trackRef.current) {
        setTrackHeight(trackRef.current.getBoundingClientRect().height);
      }
      setScrollable(
        document.documentElement.scrollHeight > window.innerHeight + 24
      );
    };
    measure();
    window.addEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(document.documentElement);
    return () => {
      window.removeEventListener("resize", measure);
      ro.disconnect();
    };
  }, []);

  const scrollToClientY = (clientY: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(
      0,
      Math.min(1, (clientY - rect.top - thumbHeight / 2) / Math.max(1, rect.height - thumbHeight))
    );
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: ratio * maxScroll, behavior: "auto" });
  };

  if (!scrollable) return null;

  return (
    <div
      ref={trackRef}
      aria-label="Page scrollbar"
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        scrollToClientY(e.clientY);
      }}
      onPointerMove={(e) => {
        if (dragging.current) scrollToClientY(e.clientY);
      }}
      onPointerUp={(e) => {
        dragging.current = false;
        e.currentTarget.releasePointerCapture(e.pointerId);
      }}
      className="fixed bottom-6 right-2 top-20 z-40 hidden w-2.5 cursor-ns-resize select-none rounded-full bg-white/12 ring-1 ring-inset ring-white/25 backdrop-blur-md transition-[width,background-color] duration-200 hover:w-3 hover:bg-white/18 sm:block"
      style={{
        boxShadow:
          "0 8px 24px -6px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.4)",
      }}
    >
      <motion.div
        style={{ y: thumbY, height: `${thumbHeight}px` }}
        className="w-full rounded-full p-[1px]"
      >
        <span
          className="block h-full w-full rounded-full"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.5) 52%, rgba(255,255,255,0.88) 100%)",
            boxShadow:
              "0 2px 14px rgba(255,255,255,0.55), inset 0 1px 1px #ffffff",
          }}
        />
      </motion.div>
    </div>
  );
}

/**
 * 2. GlassImageSlider — Smooth Liquid Glass Carousel with swipe gestures,
 *    auto-play toggle, floating glass arrows, and expanding pill dots.
 */
export interface GlassSlide {
  id: string;
  src: string;
  title: string;
  subtitle: string;
}

const DEFAULT_SLIDES: GlassSlide[] = [
  {
    id: "alpine",
    src: "/wallpapers/alpine-peaks.jpg",
    title: "Alpine Peaks",
    subtitle: "Crisp snow ridges & valley light",
  },
  {
    id: "aurora",
    src: "/wallpapers/aurora-lake.jpg",
    title: "Aurora Borealis",
    subtitle: "Emerald sky reflection over water",
  },
  {
    id: "dunes",
    src: "/wallpapers/desert-dunes.jpg",
    title: "Golden Dunes",
    subtitle: "Warm sculpted desert horizon",
  },
  {
    id: "ocean",
    src: "/wallpapers/ocean-coast.jpg",
    title: "Ocean Horizon",
    subtitle: "Turquoise shoreline waves",
  },
];

export interface GlassImageSliderProps {
  slides?: GlassSlide[];
  autoPlayMs?: number;
  className?: string;
}

export function GlassImageSlider({
  slides = DEFAULT_SLIDES,
  autoPlayMs = 4500,
  className,
}: GlassImageSliderProps) {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [autoPlay, setAutoPlay] = useState(true);
  const layoutId = useId();
  const { reducedMotion } = useGlassX();

  const paginate = (dir: number) => {
    setSlide(([prev]) => [
      (prev + dir + slides.length) % slides.length,
      dir,
    ]);
  };

  useEffect(() => {
    if (!autoPlay || reducedMotion) return;
    const id = window.setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % slides.length, 1]);
    }, autoPlayMs);
    return () => window.clearInterval(id);
  }, [autoPlay, autoPlayMs, slides.length, reducedMotion]);

  const current = slides[index] ?? slides[0];

  return (
    <GlassSurface
      radius={30}
      specularFollow={false}
      className={cn("relative overflow-hidden", className)}
      contentClassName="relative h-[300px] sm:h-[340px] w-full overflow-hidden rounded-[30px]"
    >
      {/* Animated slide image with swipe drag */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={current.id}
          custom={direction}
          initial={
            reducedMotion
              ? { opacity: 0 }
              : { x: direction > 0 ? "18%" : "-18%", opacity: 0, scale: 1.04 }
          }
          animate={
            reducedMotion
              ? { opacity: 1 }
              : { x: 0, opacity: 1, scale: 1 }
          }
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { x: direction > 0 ? "-18%" : "18%", opacity: 0, scale: 0.98 }
          }
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (info.offset.x < -55) paginate(1);
            else if (info.offset.x > 55) paginate(-1);
          }}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.title}
            draggable={false}
            className="h-full w-full select-none object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15"
          />
        </motion.div>
      </AnimatePresence>

      {/* Left / Right Floating Pure Glass Arrow Orbs */}
      <div className="pointer-events-none absolute inset-x-3.5 top-1/2 z-20 flex -translate-y-1/2 items-center justify-between">
        <GlassSurface radius={999} specularFollow={false} className="pointer-events-auto h-10 w-10">
          <motion.button
            type="button"
            aria-label="Previous slide"
            onClick={() => paginate(-1)}
            whileHover={reducedMotion ? undefined : { scale: 1.08 }}
            whileTap={reducedMotion ? undefined : { scale: 0.9 }}
            transition={GLASS_SPRINGS.press}
            className="flex h-full w-full cursor-pointer items-center justify-center rounded-full text-white outline-none"
          >
            <ChevronLeft className="h-5 w-5" />
          </motion.button>
        </GlassSurface>

        <GlassSurface radius={999} specularFollow={false} className="pointer-events-auto h-10 w-10">
          <motion.button
            type="button"
            aria-label="Next slide"
            onClick={() => paginate(1)}
            whileHover={reducedMotion ? undefined : { scale: 1.08 }}
            whileTap={reducedMotion ? undefined : { scale: 0.9 }}
            transition={GLASS_SPRINGS.press}
            className="flex h-full w-full cursor-pointer items-center justify-center rounded-full text-white outline-none"
          >
            <ChevronRight className="h-5 w-5" />
          </motion.button>
        </GlassSurface>
      </div>

      {/* Bottom Floating Liquid Glass Caption & Controls HUD */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-20 flex flex-wrap items-center justify-between gap-2">
        <GlassSurface
          radius={999}
          specularFollow={false}
          contentClassName="flex items-center gap-3 px-4 py-2"
        >
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white">
              {current.title}
            </p>
            <p className="truncate text-[10px] text-white/75">
              {current.subtitle}
            </p>
          </div>
          <button
            type="button"
            aria-label={autoPlay ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setAutoPlay((v) => !v)}
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30"
          >
            {autoPlay ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5 translate-x-0.5" />
            )}
          </button>
        </GlassSurface>

        {/* Expanding Glass Pill Pagination Dots */}
        <GlassSurface
          radius={999}
          specularFollow={false}
          contentClassName="flex items-center gap-1.5 px-3 py-2"
        >
          {slides.map((s, i) => {
            const active = i === index;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setSlide([i, i > index ? 1 : -1])}
                className="relative h-2 cursor-pointer rounded-full outline-none"
                style={{ width: active ? 22 : 8 }}
              >
                <span className="block h-full w-full rounded-full bg-white/35 transition-colors hover:bg-white/55" />
                {active && (
                  <motion.span
                    layoutId={`gx-slider-dot-${layoutId}`}
                    transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]"
                  />
                )}
              </button>
            );
          })}
        </GlassSurface>
      </div>
    </GlassSurface>
  );
}
