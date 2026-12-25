"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bot,
  Brain,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Cpu,
  FileCode2,
  Folder,
  FolderOpen,
  Sparkles,
  Terminal as TerminalIcon,
  User,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { GLASS_SPRINGS, useGlassX } from "@/lib/glassx";
import { GlassSurface, MotionGlassSurface } from "./glass-surface";
import { GlassButton } from "./glass-button";
import { GlassSpinner } from "./glass-primitives";
import { GlassPromptBar } from "./glass-widgets";

/* 1. GlassModelSelector — Full-rounded AI model picker pill */
export interface GlassModelOption {
  id: string;
  name: string;
  badge: string;
  desc: string;
}

const DEFAULT_MODELS: GlassModelOption[] = [
  { id: "neon", name: "Gemini Neon", badge: "Fast", desc: "Balanced optics & reasoning" },
  { id: "helium", name: "Gemini Helium", badge: "Pro", desc: "Deep multi-step architecture" },
  { id: "carbon", name: "Gemini Carbon", badge: "Ultra", desc: "Heavy agentic workflows" },
];

export function GlassModelSelector({
  models = DEFAULT_MODELS,
  value,
  onChange,
}: {
  models?: GlassModelOption[];
  value: string;
  onChange: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useGlassX();
  const active = models.find((m) => m.id === value) ?? models[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [open]);

  return (
    <div ref={ref} className="relative inline-flex">
      <GlassSurface radius={999} specularFollow={false}>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-full px-3.5 text-xs font-semibold text-[var(--gx-fg)] outline-none"
        >
          <Cpu className="h-3.5 w-3.5 text-sky-300" />
          <span>{active.name}</span>
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px]">
            {active.badge}
          </span>
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 text-[var(--gx-fg-muted)] transition-transform",
              open && "rotate-180"
            )}
          />
        </button>
      </GlassSurface>

      <AnimatePresence>
        {open && (
          <MotionGlassSurface
            radius={24}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            transition={GLASS_SPRINGS.pill}
            className="absolute left-0 top-[calc(100%+8px)] z-40 w-64"
            contentClassName="p-1.5 space-y-1"
          >
              {models.map((m) => {
                const selected = m.id === value;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onChange(m.id);
                      setOpen(false);
                    }}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between rounded-2xl px-3 py-2 text-left transition-colors",
                      selected ? "bg-white/22" : "hover:bg-white/12"
                    )}
                  >
                    <div>
                      <p className="text-xs font-semibold text-[var(--gx-fg)]">
                        {m.name}
                      </p>
                      <p className="text-[10px] text-[var(--gx-fg-muted)]">
                        {m.desc}
                      </p>
                    </div>
                    {selected && <Check className="h-3.5 w-3.5 text-[var(--gx-fg)]" />}
                  </button>
                );
              })}
          </MotionGlassSurface>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 2. GlassReasoning — Collapsible Chain-of-Thought glass panel */
export function GlassReasoning({
  steps = [
    "Analyzing Liquid Glass optical tokens and rim contrast...",
    "Caching 160px convex-bezel displacement map for 120fps...",
    "Binding Framer Motion spring curves to active GlassXProvider.",
  ],
}: {
  steps?: string[];
}) {
  const [open, setOpen] = useState(true);
  const { reducedMotion } = useGlassX();

  return (
    <GlassSurface radius={24} specularFollow={false} className="overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-xs font-semibold text-[var(--gx-fg)] outline-none"
      >
        <span className="flex items-center gap-2">
          <Brain className="h-4 w-4 text-sky-300" />
          <span>Reasoning • 1.2s</span>
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-[var(--gx-fg-muted)] transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reducedMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={GLASS_SPRINGS.pill}
            className="overflow-hidden"
          >
            <ol className="space-y-2 border-t border-white/15 px-4 py-3 text-xs text-[var(--gx-fg-muted)]">
              {steps.map((s, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300 shadow-[0_0_8px_#38bdf8]" />
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassSurface>
  );
}

/* 3. GlassChat — Interactive AI Message Bubbles + Suggestions + Prompt Input */
interface ChatMsg {
  id: number;
  role: "user" | "assistant";
  text: string;
}

export function GlassChat({ onNotify }: { onNotify?: (m: string) => void }) {
  const [model, setModel] = useState("neon");
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 1,
      role: "assistant",
      text: "Hey! Ask me to generate a Liquid Glass component or tweak your optics.",
    },
    {
      id: 2,
      role: "user",
      text: "Build a pure crystal glass navbar with spring hover pills.",
    },
    {
      id: 3,
      role: "assistant",
      text: "Done! Synced GlassSurface with 45° cut-crystal rims and Framer Motion layoutId pills.",
    },
  ]);

  const suggestions = [
    "Add chromatic glow",
    "Optimize for 120fps",
    "Export shadcn JSON",
  ];

  const sendMessage = (text: string) => {
    const now = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: now, role: "user", text },
      {
        id: now + 1,
        role: "assistant",
        text: `Applied "${text}" using ${model.toUpperCase()} optics! ✨`,
      },
    ]);
    onNotify?.(`AI replied to "${text}"`);
  };

  return (
    <GlassSurface radius={30} specularFollow={false} contentClassName="p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-sky-300" />
          <h3 className="text-sm font-semibold text-[var(--gx-fg)]">
            GlassX AI Chat
          </h3>
        </div>
        <GlassModelSelector value={model} onChange={setModel} />
      </div>

      <GlassReasoning />

      {/* Message bubbles */}
      <div className="max-h-56 space-y-2.5 overflow-y-auto pr-1">
        {messages.map((m) => {
          const isUser = m.role === "user";
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={GLASS_SPRINGS.press}
              className={cn(
                "flex items-start gap-2.5",
                isUser && "flex-row-reverse"
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full ring-1 ring-inset ring-white/35",
                  isUser ? "bg-sky-400/35 text-white" : "bg-white/20 text-[var(--gx-fg)]"
                )}
              >
                {isUser ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
              </span>
              <div
                className={cn(
                  "max-w-[82%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed text-[var(--gx-fg)] ring-1 ring-inset ring-white/20",
                  isUser ? "bg-sky-400/25" : "bg-white/12"
                )}
              >
                {m.text}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Suggestion chips */}
      <div className="flex flex-wrap gap-1.5">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => sendMessage(s)}
            className="cursor-pointer rounded-full bg-white/14 px-3 py-1 text-[11px] font-medium text-[var(--gx-fg)] ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/24"
          >
            {s}
          </button>
        ))}
      </div>

      <GlassPromptBar
        placeholder="Ask GlassX AI..."
        onSubmit={sendMessage}
      />
    </GlassSurface>
  );
}

/* 4. GlassFileTree — Interactive expandable Glass workspace file tree */
export function GlassFileTree() {
  const [openFolders, setOpenFolders] = useState<string[]>(["src", "glassx"]);
  const [selected, setSelected] = useState("glass-surface.tsx");

  const toggle = (id: string) =>
    setOpenFolders((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );

  const files = [
    "glass-surface.tsx",
    "glass-creative-buttons.tsx",
    "glass-ai-elements.tsx",
    "glass-media.tsx",
  ];

  return (
    <GlassSurface radius={26} specularFollow={false} contentClassName="p-4 text-xs">
      <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--gx-fg-subtle)]">
        File Tree
      </p>
      <div className="space-y-1">
        <button
          type="button"
          onClick={() => toggle("src")}
          className="flex w-full cursor-pointer items-center gap-2 rounded-full px-2.5 py-1.5 font-medium text-[var(--gx-fg)] hover:bg-white/12"
        >
          {openFolders.includes("src") ? (
            <ChevronDown className="h-3.5 w-3.5" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
          {openFolders.includes("src") ? (
            <FolderOpen className="h-3.5 w-3.5 text-sky-300" />
          ) : (
            <Folder className="h-3.5 w-3.5 text-sky-300" />
          )}
          <span>src/components</span>
        </button>

        {openFolders.includes("src") && (
          <div className="ml-4 space-y-1 border-l border-white/15 pl-2.5">
            <button
              type="button"
              onClick={() => toggle("glassx")}
              className="flex w-full cursor-pointer items-center gap-2 rounded-full px-2.5 py-1.5 font-medium text-[var(--gx-fg)] hover:bg-white/12"
            >
              {openFolders.includes("glassx") ? (
                <ChevronDown className="h-3.5 w-3.5" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5" />
              )}
              <Folder className="h-3.5 w-3.5 text-indigo-300" />
              <span>glassx</span>
            </button>

            {openFolders.includes("glassx") && (
              <div className="ml-4 space-y-0.5 border-l border-white/15 pl-2.5">
                {files.map((file) => (
                  <button
                    key={file}
                    type="button"
                    onClick={() => setSelected(file)}
                    className={cn(
                      "flex w-full cursor-pointer items-center gap-2 rounded-full px-2.5 py-1.5 transition-colors",
                      selected === file
                        ? "bg-white/22 font-semibold text-[var(--gx-fg)]"
                        : "text-[var(--gx-fg-muted)] hover:bg-white/12 hover:text-[var(--gx-fg)]"
                    )}
                  >
                    <FileCode2 className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                    <span className="truncate">{file}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </GlassSurface>
  );
}

/* 5. GlassTerminal — Pure translucent glass CLI output viewer */
export function GlassTerminal() {
  const [copied, setCopied] = useState(false);
  const cmd = "npx shadcn@latest add https://glassx.dev/r/button.json";

  const copyCmd = async () => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <GlassSurface radius={26} specularFollow={false} className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/15 px-4 py-2.5">
        <span className="flex items-center gap-2 text-xs font-medium text-[var(--gx-fg-muted)]">
          <TerminalIcon className="h-3.5 w-3.5" />
          Terminal
        </span>
        <button
          type="button"
          onClick={copyCmd}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-medium text-[var(--gx-fg)] hover:bg-white/25"
        >
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="space-y-1.5 p-4 font-mono text-xs text-[var(--gx-fg)]">
        <p>
          <span className="text-sky-300">$</span> {cmd}
        </p>
        <p className="text-emerald-300">✓ Installed GlassButton + Live Optics</p>
        <p className="text-[var(--gx-fg-muted)]">✓ Ready in 180ms (zero errors)</p>
      </div>
    </GlassSurface>
  );
}

/* 6. GlassAgentPlan — AI Agent Plan / Tool / Confirmation Card */
export function GlassAgentPlan({
  onApprove,
}: {
  onApprove?: () => void;
}) {
  const [approved, setApproved] = useState(false);

  return (
    <GlassSurface radius={26} specularFollow={false} contentClassName="p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-xs font-semibold text-[var(--gx-fg)]">
          <Wrench className="h-3.5 w-3.5 text-amber-300" />
          Agent Plan & Tool Confirmation
        </span>
        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-medium text-[var(--gx-fg)]">
          {approved ? "Completed" : "Awaiting Approval"}
        </span>
      </div>

      <div className="space-y-1.5 text-xs">
        <div className="flex items-center justify-between rounded-2xl bg-white/10 px-3 py-2">
          <span className="text-[var(--gx-fg)]">1. Generate SVG displacement cache</span>
          <Check className="h-3.5 w-3.5 text-emerald-300" />
        </div>
        <div className="flex items-center justify-between rounded-2xl bg-white/10 px-3 py-2">
          <span className="text-[var(--gx-fg)]">2. Sync Live Optics across 68 components</span>
          {approved ? (
            <Check className="h-3.5 w-3.5 text-emerald-300" />
          ) : (
            <GlassSpinner size="sm" />
          )}
        </div>
      </div>

      {!approved && (
        <div className="flex items-center justify-end gap-2 pt-1">
          <GlassButton size="sm" variant="ghost">
            Skip
          </GlassButton>
          <GlassButton
            size="sm"
            variant="accent"
            onClick={() => {
              setApproved(true);
              onApprove?.();
            }}
          >
            Approve Tool
          </GlassButton>
        </div>
      )}
    </GlassSurface>
  );
}
