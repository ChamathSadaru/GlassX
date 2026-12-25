"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface GlassAutoSkeletonProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** When true, every child element automatically transforms into an exact 1:1 shimmering Liquid Glass skeleton */
  loading: boolean;
  children: React.ReactNode;
}

/**
 * GlassAutoSkeleton — Zero-effort 1:1 automatic Liquid Glass skeleton wrapper.
 * Wrap any GlassX component, card, table, form, or custom JSX and toggle `loading`.
 */
export function GlassAutoSkeleton({
  loading,
  children,
  className,
  ...rest
}: GlassAutoSkeletonProps) {
  return (
    <div
      data-gx-loading={loading ? "true" : undefined}
      aria-busy={loading || undefined}
      className={cn("transition-opacity duration-250", className)}
      {...rest}
    >
      {children}
    </div>
  );
}
