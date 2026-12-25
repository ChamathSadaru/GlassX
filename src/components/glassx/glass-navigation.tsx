"use client";

import React, { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface } from "./glass-surface";

/* 1. GlassTabs — Full tab system with sliding glass pill + spring content transition */
export interface GlassTabItem {
  value: string;
  label: string;
  icon?: React.ReactNode;
  content: React.ReactNode;
}

export interface GlassTabsProps {
  tabs: GlassTabItem[];
  defaultValue?: string;
  className?: string;
}

export function GlassTabs({ tabs, defaultValue, className }: GlassTabsProps) {
  const [active, setActive] = useState(defaultValue ?? tabs[0]?.value ?? "");
  const layoutId = useId();
  const { reducedMotion } = useGlassX();
  const current = tabs.find((t) => t.value === active) ?? tabs[0];

  return (
    <div className={cn("space-y-4", className)}>
      <GlassSurface
        radius={999}
        specularFollow={false}
        className="inline-flex max-w-full overflow-x-auto"
        contentClassName="flex items-center gap-1 p-1.5"
        role="tablist"
      >
        {tabs.map((tab) => {
          const isActive = tab.value === active;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(tab.value)}
              className={cn(
                "relative flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 outline-none sm:text-sm",
                isActive
                  ? "text-[var(--gx-fg)]"
                  : "text-[var(--gx-fg-muted)] hover:text-[var(--gx-fg)]"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId={`gx-tabs-pill-${layoutId}`}
                  transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill}
                  className="pointer-events-none absolute inset-0 rounded-full bg-white/24"
                  style={{
                    boxShadow:
                      "inset 0 1px 0.5px rgba(255,255,255,0.65), inset 0 0 0 1px rgba(255,255,255,0.28)",
                  }}
                />
              )}
              {tab.icon && <span className="relative z-10">{tab.icon}</span>}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </GlassSurface>

      <GlassSurface radius={26} contentClassName="p-5">
        <AnimatePresence mode="wait">
          {current && (
            <motion.div
              key={current.value}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm text-[var(--gx-fg-muted)]"
            >
              {current.content}
            </motion.div>
          )}
        </AnimatePresence>
      </GlassSurface>
    </div>
  );
}

/* 2. GlassAccordion — Smooth spring collapsible panels */
export interface GlassAccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface GlassAccordionProps {
  items: GlassAccordionItem[];
  defaultOpenId?: string;
  className?: string;
}

export function GlassAccordion({
  items,
  defaultOpenId,
  className,
}: GlassAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenId ?? items[0]?.id ?? null
  );
  const { reducedMotion } = useGlassX();

  return (
    <div className={cn("space-y-2.5", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <GlassSurface
            key={item.id}
            radius={24}
            specularFollow={false}
            className="overflow-hidden"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left text-sm font-medium text-[var(--gx-fg)] outline-none"
            >
              <span>{item.title}</span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.press}
                className="shrink-0 text-[var(--gx-fg-muted)]"
              >
                <ChevronDown className="h-4 w-4" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={
                    reducedMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={
                    reducedMotion
                      ? { opacity: 1 }
                      : { height: "auto", opacity: 1 }
                  }
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill}
                  className="overflow-hidden"
                >
                  <div className="border-t border-white/15 px-5 py-3.5 text-xs leading-relaxed text-[var(--gx-fg-muted)]">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassSurface>
        );
      })}
    </div>
  );
}

/* 3. GlassBreadcrumb — Full-rounded glass trail pill */
export interface GlassBreadcrumbProps {
  items: { label: string; onClick?: () => void }[];
  className?: string;
}

export function GlassBreadcrumb({ items, className }: GlassBreadcrumbProps) {
  return (
    <GlassSurface
      radius={999}
      specularFollow={false}
      className={cn("inline-flex max-w-full", className)}
      contentClassName="flex items-center gap-1.5 px-4 py-2 text-xs font-medium"
    >
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <React.Fragment key={item.label}>
              <button
                type="button"
                onClick={item.onClick}
                className={cn(
                  "cursor-pointer rounded-full px-2 py-0.5 transition-colors",
                  isLast
                    ? "bg-white/20 text-[var(--gx-fg)]"
                    : "text-[var(--gx-fg-muted)] hover:bg-white/12 hover:text-[var(--gx-fg)]"
                )}
              >
                {item.label}
              </button>
              {!isLast && (
                <ChevronRight className="h-3.5 w-3.5 text-[var(--gx-fg-subtle)]" />
              )}
            </React.Fragment>
          );
        })}
      </nav>
    </GlassSurface>
  );
}

/* 4. GlassPagination — Full-rounded circular page orbs with layoutId spring indicator */
export interface GlassPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function GlassPagination({
  page,
  totalPages,
  onPageChange,
  className,
}: GlassPaginationProps) {
  const layoutId = useId();
  const { reducedMotion } = useGlassX();
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <GlassSurface
      radius={999}
      specularFollow={false}
      className={cn("inline-flex", className)}
      contentClassName="flex items-center gap-1 p-1.5"
    >
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(Math.max(1, page - 1))}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--gx-fg-muted)] transition-colors hover:bg-white/15 hover:text-[var(--gx-fg)] disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {pages.map((p) => {
        const active = p === page;
        return (
          <button
            key={p}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => onPageChange(p)}
            className={cn(
              "relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors outline-none",
              active
                ? "text-[var(--gx-fg)]"
                : "text-[var(--gx-fg-muted)] hover:text-[var(--gx-fg)]"
            )}
          >
            {active && (
              <motion.span
                layoutId={`gx-page-pill-${layoutId}`}
                transition={reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill}
                className="pointer-events-none absolute inset-0 rounded-full bg-white/28"
                style={{
                  boxShadow:
                    "inset 0 1px 0.5px rgba(255,255,255,0.7), inset 0 0 0 1px rgba(255,255,255,0.32)",
                }}
              />
            )}
            <span className="relative z-10">{p}</span>
          </button>
        );
      })}

      <button
        type="button"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--gx-fg-muted)] transition-colors hover:bg-white/15 hover:text-[var(--gx-fg)] disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </GlassSurface>
  );
}
