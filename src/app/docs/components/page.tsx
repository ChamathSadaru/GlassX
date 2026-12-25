"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { INDIVIDUAL_COMPONENTS } from "@/lib/docs-components";

export default function ComponentsIndexPage() {
  const [query, setQuery] = useState("");

  const filtered = INDIVIDUAL_COMPONENTS.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.description.toLowerCase().includes(query.toLowerCase()) ||
      c.group.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <article id="overview" className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Components
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Browse all {INDIVIDUAL_COMPONENTS.length} individual Liquid Glass component docs alphabetically.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter components..."
            className="h-9 w-full rounded-lg border border-zinc-200 bg-zinc-100/80 pl-9 pr-3 text-xs text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-600"
          />
        </div>
      </div>

      <div id="preview" className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((comp) => (
          <Link
            key={comp.slug}
            href={`/docs/components/${comp.slug}`}
            className="group rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-sm font-semibold text-zinc-950 dark:text-white">
                {comp.name}
                {comp.isNew && (
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                )}
              </span>
              <span className="text-[10px] text-zinc-400">{comp.group}</span>
            </div>
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              {comp.description}
            </p>
            <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-zinc-700 group-hover:underline dark:text-zinc-300">
              Open
              <ArrowRight className="h-3 w-3" />
            </div>
          </Link>
        ))}
      </div>
    </article>
  );
}
