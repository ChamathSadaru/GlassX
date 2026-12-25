"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  AppWindow,
  Clipboard,
  Folder,
  Layers,
  Mic,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface } from "./glass-surface";

export interface GlassCommandItem {
  id: string;
  label: string;
  shortcut: string;
  icon: React.ReactNode;
}

const DEFAULT_ITEMS: GlassCommandItem[] = [
  { id: "apps", label: "Applications", shortcut: "⌘ A", icon: <AppWindow className="h-4 w-4" /> },
  { id: "files", label: "Files", shortcut: "⌘ F", icon: <Folder className="h-4 w-4" /> },
  { id: "actions", label: "Actions", shortcut: "⌘ K", icon: <Layers className="h-4 w-4" /> },
  { id: "clipboard", label: "Clipboard", shortcut: "⌘ V", icon: <Clipboard className="h-4 w-4" /> },
];

export interface GlassCommandPaletteProps {
  items?: GlassCommandItem[];
  placeholder?: string;
  className?: string;
  onSelect?: (item: GlassCommandItem) => void;
}

/**
 * Spotlight-style detached Liquid Glass Command Palette.
 * Fully powered by GlassSurface so every Live Optics Lab slider updates it in real time.
 */
export function GlassCommandPalette({
  items = DEFAULT_ITEMS,
  placeholder = "Search or Ask",
  className,
  onSelect,
}: GlassCommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [focused, setFocused] = useState(false);
  const { reducedMotion } = useGlassX();

  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={cn("mx-auto w-full space-y-2.5", className)}>
      {/* Search Pill */}
      <GlassSurface
        radius={999}
        refract
        contentClassName="flex h-14 items-center gap-3 px-5"
      >
        {/* Glowing beam caret */}
        <span
          aria-hidden="true"
          className={cn(
            "h-6 w-[2px] shrink-0 rounded-full bg-[var(--gx-fg)] transition-opacity",
            focused ? "opacity-100" : "gx-glow-caret"
          )}
          style={{
            boxShadow:
              "0 0 12px 2px rgba(255, 255, 255, 0.85), 0 0 20px var(--gx-accent-glow)",
          }}
        />
        <input
          type="text"
          value={query}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-base font-normal text-[var(--gx-fg)] placeholder:text-[var(--gx-fg-subtle)] outline-none"
        />
        <button
          type="button"
          aria-label="Voice search"
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--gx-fg-muted)] transition-colors hover:bg-white/15 hover:text-[var(--gx-fg)]"
        >
          <Mic className="h-4 w-4" />
        </button>
      </GlassSurface>

      {/* Detached Frosted Results Panel */}
      <GlassSurface radius={26} refract contentClassName="p-2">
        {filtered.length === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-[var(--gx-fg-muted)]">
            No matching results
          </p>
        ) : (
          <ul className="space-y-0.5" role="listbox">
            {filtered.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id} role="option" aria-selected={isActive}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(item.id)}
                    onClick={() => onSelect?.(item)}
                    className="relative flex w-full cursor-pointer items-center gap-3.5 rounded-2xl px-4 py-2.5 text-left text-sm font-medium text-[var(--gx-fg)] outline-none transition-colors"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="gx-cmd-active-row"
                        transition={
                          reducedMotion ? { duration: 0 } : GLASS_SPRINGS.pill
                        }
                        className="pointer-events-none absolute inset-0 rounded-2xl bg-white/16"
                        style={{
                          boxShadow:
                            "inset 0 1px 0.5px var(--gx-rim-top), inset 0 0 0 1px var(--gx-border)",
                        }}
                      />
                    )}
                    <span className="relative z-10 text-[var(--gx-fg-muted)]">
                      {item.icon}
                    </span>
                    <span className="relative z-10 flex-1">{item.label}</span>
                    <span className="relative z-10 font-mono text-xs text-[var(--gx-fg-subtle)]">
                      {item.shortcut}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </GlassSurface>
    </div>
  );
}
