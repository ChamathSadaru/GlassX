"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Home,
  Moon,
  Sun,
  Terminal,
} from "lucide-react";
import {
  AuroraPillButton,
  CrystalLensButton,
  GlassAccordion,
  GlassActionMenu,
  GlassAgentPlan,
  GlassAlert,
  GlassAlertDialog,
  GlassAreaChart,
  GlassArrowPill,
  GlassAutoSkeleton,
  GlassAvatar,
  GlassBadge,
  GlassBreadcrumb,
  GlassButton,
  GlassButtonGroup,
  GlassCalendar,
  GlassChart,
  GlassChat,
  GlassCheckbox,
  GlassCodeBlock,
  GlassCollapsible,
  GlassCombobox,
  GlassCommandPalette,
  GlassContextMenu,
  GlassDatePicker,
  GlassDonutChart,
  GlassDrawer,
  GlassDropdown,
  GlassDropzone,
  GlassEmpty,
  GlassFeatureCard,
  GlassFileTree,
  GlassFocusPill,
  GlassHoverCard,
  GlassImageSlider,
  GlassInput,
  GlassKbd,
  GlassLikeBurstButton,
  GlassModal,
  GlassModelSelector,
  GlassOtpInput,
  GlassPagination,
  GlassPasswordInput,
  GlassPopover,
  GlassPricingCard,
  GlassProductCard,
  GlassProfileCard,
  GlassProgress,
  GlassPromptBar,
  GlassRadialMenu,
  GlassRadioGroup,
  GlassReasoning,
  GlassScrollArea,
  GlassSegmented,
  GlassSeparator,
  GlassSidebar,
  GlassSkeleton,
  GlassSlideConfirmButton,
  GlassSpinner,
  GlassSplitRevealButton,
  GlassStatCard,
  GlassStepForm,
  GlassSwitch,
  GlassTabBar,
  GlassTable,
  GlassTabs,
  GlassTerminal,
  GlassTextarea,
  GlassTimePicker,
  GlassToggleGroup,
  GlassTooltip,
  GlassVerticalSlider,
  LiquidDottedSlider,
  LiquidHoldButton,
  MorphActionButton,
  OrbitGlowButton,
  PrismRingButton,
  TactileRimButton,
} from "@/components/glassx";
import { INDIVIDUAL_COMPONENTS } from "@/lib/docs-components";
import { cn } from "@/lib/utils";

function SingleComponentPreview({ slug }: { slug: string }) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date>(new Date());
  const [time, setTime] = useState("10:30 AM");
  const [checked, setChecked] = useState(true);
  const [val, setVal] = useState("nextjs");
  const [seg, setSeg] = useState("week");
  const [tab, setTab] = useState("home");
  const [page, setPage] = useState(2);
  const [otp, setOtp] = useState("4829");
  const [vol, setVol] = useState(64);
  const [model, setModel] = useState("neon");
  const [skel, setSkel] = useState(true);

  switch (slug) {
    case "accordion":
      return (
        <div className="w-full max-w-lg">
          <GlassAccordion
            items={[
              { id: "1", title: "Live Optics Sync", content: "Changes to blur, frost, or specular update every accordion instantly." },
              { id: "2", title: "Smooth Spring Motion", content: "Powered by Framer Motion GPU springs." },
            ]}
          />
        </div>
      );
    case "alert":
      return (
        <div className="w-full max-w-lg">
          <GlassAlert
            variant="success"
            title="GlassX Optics Synced"
            description="Every surface is synced to GlassXProvider in real time."
          />
        </div>
      );
    case "alert-dialog":
      return (
        <>
          <GlassButton variant="danger" onClick={() => setOpen(true)}>
            Open Alert Dialog
          </GlassButton>
          <GlassAlertDialog open={open} onClose={() => setOpen(false)} onConfirm={() => {}} />
        </>
      );
    case "auto-skeleton":
      return (
        <div className="w-full max-w-md space-y-4">
          <GlassSwitch checked={skel} onCheckedChange={setSkel} label={skel ? "Auto Skeleton: ON" : "Auto Skeleton: OFF"} />
          <GlassAutoSkeleton loading={skel}>
            <GlassProfileCard />
          </GlassAutoSkeleton>
        </div>
      );
    case "avatar":
      return (
        <div className="flex -space-x-2.5">
          <GlassAvatar initials="GX" online gradient="linear-gradient(135deg, #38bdf8, #6366f1)" />
          <GlassAvatar initials="CZ" online gradient="linear-gradient(135deg, #f472b6, #fb923c)" />
          <GlassAvatar initials="LK" gradient="linear-gradient(135deg, #34d399, #0ea5e9)" />
        </div>
      );
    case "badge":
      return (
        <div className="flex flex-wrap gap-2.5">
          <GlassBadge dotColor="#4ade80">Live Optics</GlassBadge>
          <GlassBadge dotColor="#38bdf8">React 19</GlassBadge>
          <GlassBadge>Full Rounded</GlassBadge>
        </div>
      );
    case "breadcrumb":
      return (
        <GlassBreadcrumb
          items={[{ label: "Home" }, { label: "Components" }, { label: "Breadcrumb" }]}
        />
      );
    case "button":
    case "buttons":
      return (
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <CrystalLensButton>Explore</CrystalLensButton>
          <TactileRimButton>Get</TactileRimButton>
          <AuroraPillButton>Thankyou chamthZ</AuroraPillButton>
          <PrismRingButton icon={<Home className="h-5 w-5" />} label="Home" />
          <GlassArrowPill>I want it!</GlassArrowPill>
          <GlassFocusPill icon={<Moon className="h-4 w-4" />} label="Focus" active />
          <MorphActionButton label="Deploy App" successLabel="Deployed!" />
          <LiquidHoldButton />
          <OrbitGlowButton>Launch AI</OrbitGlowButton>
          <GlassLikeBurstButton />
          <GlassSplitRevealButton />
          <GlassSlideConfirmButton />
        </div>
      );
    case "button-group":
      return (
        <GlassButtonGroup
          items={[{ label: "Left" }, { label: "Center" }, { label: "Right" }]}
        />
      );
    case "calendar":
      return <GlassCalendar selected={date} onSelect={setDate} />;
    case "card":
    case "cards":
      return (
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
          <GlassStatCard />
          <GlassProfileCard />
          <GlassPricingCard />
          <GlassFeatureCard />
        </div>
      );
    case "carousel":
      return (
        <div className="w-full max-w-xl">
          <GlassImageSlider />
        </div>
      );
    case "chart":
      return (
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
          <GlassChart />
          <GlassAreaChart />
          <GlassDonutChart />
        </div>
      );
    case "checkbox":
      return (
        <GlassCheckbox
          checked={checked}
          onCheckedChange={setChecked}
          label="Enable Liquid Glass animations"
        />
      );
    case "code-block":
      return (
        <div className="w-full max-w-lg">
          <GlassCodeBlock />
        </div>
      );
    case "collapsible":
      return (
        <div className="w-full max-w-md">
          <GlassCollapsible title="Optical Refraction Details">
            Uses cached 160px convex-bezel displacement maps and 45° cut-crystal rims.
          </GlassCollapsible>
        </div>
      );
    case "combobox":
      return (
        <div className="w-full max-w-xs">
          <GlassCombobox
            value={val}
            onValueChange={setVal}
            options={[
              { value: "nextjs", label: "Next.js 15" },
              { value: "react", label: "React 19" },
              { value: "tailwind", label: "Tailwind CSS v4" },
            ]}
          />
        </div>
      );
    case "command":
      return (
        <div className="w-full max-w-md">
          <GlassCommandPalette />
        </div>
      );
    case "context-menu":
      return (
        <div className="w-full max-w-md">
          <GlassContextMenu />
        </div>
      );
    case "date-picker":
      return (
        <div className="w-full max-w-xs">
          <GlassDatePicker value={date} onChange={setDate} />
        </div>
      );
    case "dialog":
      return (
        <>
          <GlassButton variant="accent" onClick={() => setOpen(true)}>
            Open Glass Modal
          </GlassButton>
          <GlassModal open={open} onClose={() => setOpen(false)} title="GlassX Dialog">
            Smooth spring-animated Liquid Glass dialog.
          </GlassModal>
        </>
      );
    case "drawer":
      return (
        <>
          <GlassButton variant="glass" onClick={() => setOpen(true)}>
            Open Slide Drawer
          </GlassButton>
          <GlassDrawer open={open} onClose={() => setOpen(false)} title="GlassX Drawer">
            Slide-in Liquid Glass side sheet.
          </GlassDrawer>
        </>
      );
    case "dropdown-menu":
      return (
        <GlassActionMenu
          trigger={<GlassButton>Open Action Menu</GlassButton>}
          items={[
            { id: "copy", label: "Copy Token", shortcut: "⌘C" },
            { id: "share", label: "Share Link", shortcut: "⌘S" },
            { id: "del", label: "Delete", danger: true },
          ]}
        />
      );
    case "dropzone":
      return (
        <div className="w-full max-w-md">
          <GlassDropzone />
        </div>
      );
    case "empty":
      return (
        <div className="w-full max-w-sm">
          <GlassEmpty onAction={() => {}} />
        </div>
      );
    case "hover-card":
      return <GlassHoverCard triggerLabel="@chamathz (Hover me)" />;
    case "input":
      return (
        <div className="w-full max-w-sm space-y-3">
          <GlassInput placeholder="hello@glassx.dev" />
          <GlassPasswordInput placeholder="Enter password..." />
        </div>
      );
    case "input-otp":
      return <GlassOtpInput value={otp} onChange={setOtp} />;
    case "kbd":
      return (
        <div className="flex items-center gap-2">
          <GlassKbd>⌘</GlassKbd>
          <GlassKbd>⇧</GlassKbd>
          <GlassKbd>K</GlassKbd>
        </div>
      );
    case "pagination":
      return <GlassPagination page={page} totalPages={5} onPageChange={setPage} />;
    case "popover":
      return (
        <GlassPopover trigger={<GlassButton>Open Popover</GlassButton>}>
          <p className="text-sm font-semibold">GlassX Popover</p>
          <p className="mt-1 text-xs text-[var(--gx-fg-muted)]">
            Floating crystal popover card.
          </p>
        </GlassPopover>
      );
    case "product-card":
      return (
        <div className="w-full max-w-xs">
          <GlassProductCard />
        </div>
      );
    case "progress":
      return (
        <div className="w-full max-w-md">
          <GlassProgress value={76} label="Liquid Build Progress" />
        </div>
      );
    case "radial-menu":
      return <GlassRadialMenu />;
    case "radio-group":
      return (
        <GlassRadioGroup
          value={seg}
          onValueChange={setSeg}
          options={[
            { value: "day", label: "Eco" },
            { value: "week", label: "Balanced" },
            { value: "month", label: "Ultra Glass" },
          ]}
        />
      );
    case "scroll-area":
      return (
        <div className="w-full max-w-md">
          <GlassScrollArea height={180}>
            <div className="space-y-2 text-xs text-[var(--gx-fg-muted)]">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="rounded-2xl bg-white/10 p-3">
                  Liquid Glass Scroll Item #{i + 1}
                </div>
              ))}
            </div>
          </GlassScrollArea>
        </div>
      );
    case "segmented":
      return (
        <GlassSegmented
          value={seg}
          onValueChange={setSeg}
          options={[
            { value: "day", label: "Day" },
            { value: "week", label: "Week" },
            { value: "month", label: "Month" },
          ]}
        />
      );
    case "select":
      return (
        <div className="w-full max-w-xs">
          <GlassDropdown
            value={val}
            onValueChange={setVal}
            options={[
              { value: "nextjs", label: "Next.js 15", badge: "v15" },
              { value: "react", label: "React 19", badge: "v19" },
            ]}
          />
        </div>
      );
    case "separator":
      return (
        <div className="w-full max-w-md space-y-3 text-center text-xs">
          <p>Above Separator</p>
          <GlassSeparator />
          <p>Below Separator</p>
        </div>
      );
    case "sidebar":
      return <GlassSidebar />;
    case "skeleton":
      return (
        <div className="flex items-center gap-3">
          <GlassSkeleton className="h-12 w-12" />
          <div className="space-y-2">
            <GlassSkeleton className="h-3 w-36" />
            <GlassSkeleton className="h-2.5 w-24" />
          </div>
        </div>
      );
    case "slider":
      return (
        <div className="flex w-full max-w-md items-center gap-5">
          <GlassVerticalSlider label="Brightness" value={vol} onChange={setVol} icon={<Sun className="h-5 w-5" />} />
          <div className="flex-1">
            <LiquidDottedSlider label="Volume" value={vol} onChange={setVol} />
          </div>
        </div>
      );
    case "spinner":
      return (
        <div className="flex items-center gap-5">
          <GlassSpinner size="sm" />
          <GlassSpinner size="md" />
          <GlassSpinner size="lg" />
        </div>
      );
    case "step-form":
      return (
        <div className="w-full max-w-md">
          <GlassStepForm />
        </div>
      );
    case "switch":
      return (
        <GlassSwitch
          checked={checked}
          onCheckedChange={setChecked}
          label="Pure Liquid Glass Switch"
        />
      );
    case "tab-bar":
      return (
        <GlassTabBar
          value={tab}
          onValueChange={setTab}
          items={[
            { value: "home", label: "Home", icon: <Home className="h-4 w-4" /> },
            { value: "alerts", label: "Alerts", icon: <Moon className="h-4 w-4" />, badge: 3 },
          ]}
        />
      );
    case "table":
      return (
        <div className="w-full max-w-xl">
          <GlassTable
            rows={[
              { id: "1", name: "GlassSurface", initials: "GS", gradient: "linear-gradient(135deg,#38bdf8,#818cf8)", role: "Core", status: "Active", latency: "120fps" },
              { id: "2", name: "MorphActionButton", initials: "MA", gradient: "linear-gradient(135deg,#f472b6,#fb923c)", role: "Action", status: "Syncing", latency: "120fps" },
            ]}
          />
        </div>
      );
    case "tabs":
      return (
        <div className="w-full max-w-md">
          <GlassTabs
            tabs={[
              { value: "a", label: "Optics", content: "Live optical controls via GlassXProvider." },
              { value: "b", label: "Motion", content: "Framer Motion GPU spring physics." },
            ]}
          />
        </div>
      );
    case "textarea":
      return (
        <div className="w-full max-w-md">
          <GlassTextarea placeholder="Write in pure crystal glass..." />
        </div>
      );
    case "time-picker":
      return (
        <div className="w-full max-w-xs">
          <GlassTimePicker value={time} onChange={setTime} />
        </div>
      );
    case "toggle-group":
      return <GlassToggleGroup />;
    case "tooltip":
      return (
        <GlassTooltip content="Pure Liquid Glass Tooltip ✨">
          <GlassButton>Hover for Tooltip</GlassButton>
        </GlassTooltip>
      );
    case "agent-plan":
      return (
        <div className="w-full max-w-md">
          <GlassAgentPlan />
        </div>
      );
    case "chat":
    case "ai-elements":
      return (
        <div className="w-full max-w-xl">
          <GlassChat />
        </div>
      );
    case "file-tree":
      return (
        <div className="w-full max-w-xs">
          <GlassFileTree />
        </div>
      );
    case "model-selector":
      return <GlassModelSelector value={model} onChange={setModel} />;
    case "prompt-input":
      return (
        <div className="w-full max-w-md">
          <GlassPromptBar />
        </div>
      );
    case "reasoning":
      return (
        <div className="w-full max-w-md">
          <GlassReasoning />
        </div>
      );
    case "terminal":
      return (
        <div className="w-full max-w-md">
          <GlassTerminal />
        </div>
      );
    default:
      return null;
  }
}

export default function ComponentDocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [showFullCode, setShowFullCode] = useState(false);
  const [installTab, setInstallTab] = useState<"command" | "manual">("command");
  const [pm, setPm] = useState<"pnpm" | "npm" | "yarn" | "bun">("pnpm");
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const normalizedSlug = slug === "ai-elements" ? "chat" : slug;
  const idx = INDIVIDUAL_COMPONENTS.findIndex((c) => c.slug === normalizedSlug);
  const entry = INDIVIDUAL_COMPONENTS[idx];
  const prev = idx > 0 ? INDIVIDUAL_COMPONENTS[idx - 1] : null;
  const next =
    idx >= 0 && idx < INDIVIDUAL_COMPONENTS.length - 1
      ? INDIVIDUAL_COMPONENTS[idx + 1]
      : null;

  if (!entry) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold">Component not found</h1>
        <Link href="/docs/components" className="mt-4 inline-block text-sm underline">
          Back to Components
        </Link>
      </div>
    );
  }

  const pmCmd = {
    pnpm: `pnpm dlx shadcn@latest add https://glassx.dev/r/${entry.slug}.json`,
    npm: `npx shadcn@latest add https://glassx.dev/r/${entry.slug}.json`,
    yarn: `yarn dlx shadcn@latest add https://glassx.dev/r/${entry.slug}.json`,
    bun: `bunx --bun shadcn@latest add https://glassx.dev/r/${entry.slug}.json`,
  }[pm];

  const copyText = async (text: string, setter: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      setTimeout(() => setter(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <article id="overview" className="space-y-8">
      {/* Header row matching shadcn/ui */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            {entry.name}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {entry.description}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => copyText(entry.usageCode, setCopiedCode)}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-100/80 px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {copiedCode ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedCode ? "Copied" : "Copy Page"}
          </button>
          {prev && (
            <Link
              href={`/docs/components/${prev.slug}`}
              aria-label={`Previous: ${prev.name}`}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100/80 text-zinc-600 transition-colors hover:bg-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          )}
          {next && (
            <Link
              href={`/docs/components/${next.slug}`}
              aria-label={`Next: ${next.name}`}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100/80 text-zinc-600 transition-colors hover:bg-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Framed Live Preview Stage + Expandable View Code */}
      <section id="preview" className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div
          className="relative flex min-h-[280px] items-center justify-center p-6 sm:p-10"
          style={{
            backgroundImage: "url('/wallpapers/alpine-peaks.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-slate-950/35"
          />
          <div className="relative z-10 flex w-full items-center justify-center text-white">
            <SingleComponentPreview slug={entry.slug} />
          </div>
        </div>

        <div className="relative border-t border-zinc-200 bg-zinc-950 text-zinc-100 dark:border-zinc-800">
          <pre
            className={cn(
              "overflow-x-auto p-4 font-mono text-xs leading-relaxed transition-all",
              !showFullCode && "max-h-24 overflow-hidden opacity-60"
            )}
          >
            {entry.usageCode}
          </pre>
          {!showFullCode && (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent">
              <button
                type="button"
                onClick={() => setShowFullCode(true)}
                className="cursor-pointer rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white shadow-md transition-colors hover:bg-zinc-800"
              >
                View Code
              </button>
            </div>
          )}
          {showFullCode && (
            <div className="flex justify-end border-t border-zinc-800 px-4 py-2">
              <button
                type="button"
                onClick={() => setShowFullCode(false)}
                className="cursor-pointer text-xs text-zinc-400 hover:text-white"
              >
                Collapse Code
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Installation section */}
      <section id="installation" className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
          Installation
        </h2>

        <div className="flex gap-5 border-b border-zinc-200 text-sm font-medium dark:border-zinc-800">
          {(["command", "manual"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setInstallTab(t)}
              className={cn(
                "cursor-pointer border-b-2 pb-2.5 capitalize transition-colors",
                installTab === t
                  ? "border-zinc-950 text-zinc-950 dark:border-white dark:text-white"
                  : "border-transparent text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {installTab === "command" ? (
          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 text-zinc-100 dark:border-zinc-800">
            <div className="flex items-center justify-between border-b border-zinc-800 px-3.5 py-2">
              <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-zinc-400" />
                {(["pnpm", "npm", "yarn", "bun"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setPm(m)}
                    className={cn(
                      "cursor-pointer rounded-md px-2 py-0.5 text-xs font-medium transition-colors",
                      pm === m
                        ? "bg-zinc-800 text-white"
                        : "text-zinc-400 hover:text-zinc-200"
                    )}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => copyText(pmCmd, setCopiedCmd)}
                className="cursor-pointer rounded-md p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                aria-label="Copy install command"
              >
                {copiedCmd ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs text-zinc-200">
              {pmCmd}
            </pre>
          </div>
        ) : (
          <div className="rounded-xl border border-zinc-200 bg-zinc-100/60 p-4 text-xs leading-relaxed text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300">
            Copy <code>src/lib/glassx/</code> and the component file from{" "}
            <code>src/components/glassx/</code> into your project, then import{" "}
            <strong>{entry.name}</strong> from <code>@/components/glassx</code>.
          </div>
        )}
      </section>
    </article>
  );
}
