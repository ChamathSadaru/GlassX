"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { GlassSurface } from "./glass-surface";

export interface GlassInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  rightSlot?: React.ReactNode;
  containerClassName?: string;
}

export const GlassInput = React.forwardRef<HTMLInputElement, GlassInputProps>(
  function GlassInput(
    { icon, rightSlot, className, containerClassName, onFocus, onBlur, ...rest },
    ref
  ) {
    const [focused, setFocused] = useState(false);

    return (
      <GlassSurface
        radius={999}
        specularFollow={false}
        className={cn(
          "w-full transition-shadow duration-250",
          focused && "ring-2 ring-[var(--gx-accent)]/60",
          containerClassName
        )}
        contentClassName="flex items-center gap-2.5 px-4 h-12"
      >
        {icon && (
          <span className="shrink-0 text-[var(--gx-fg-muted)]">{icon}</span>
        )}
        <input
          ref={ref}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          className={cn(
            "w-full bg-transparent text-sm text-[var(--gx-fg)] placeholder:text-[var(--gx-fg-subtle)] outline-none",
            className
          )}
          {...rest}
        />
        {rightSlot && <span className="shrink-0">{rightSlot}</span>}
      </GlassSurface>
    );
  }
);
