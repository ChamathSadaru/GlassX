"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Bell,
  Camera,
  Check,
  Compass,
  Copy,
  Flashlight,
  Globe,
  Heart,
  Home,
  Layers,
  Lock,
  Mail,
  Moon,
  MoreHorizontal,
  Palette,
  Pause,
  Play,
  RotateCcw,
  Search,
  Settings,
  Share2,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Timer,
  Trash2,
  User,
  Volume2,
  VolumeX,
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
  GlassCard,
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
  GlassIconOrb,
  GlassImageSlider,
  GlassInput,
  GlassKbd,
  GlassLikeBurstButton,
  GlassModal,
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
  GlassScheduleCard,
  GlassScrollArea,
  GlassSegmented,
  GlassSeparator,
  GlassSidebar,
  GlassSkeleton,
  GlassSlideConfirmButton,
  GlassSlider,
  GlassSpinner,
  GlassSplitRevealButton,
  GlassStatCard,
  GlassStepForm,
  GlassSurface,
  GlassSwitch,
  GlassTabBar,
  GlassTable,
  GlassTabs,
  GlassTerminal,
  GlassTextarea,
  GlassTimePicker,
  GlassToastStack,
  GlassToggleGroup,
  GlassTooltip,
  type GlassToastItem,
  GlassVerticalSlider,
  LiquidDottedSlider,
  LiquidHoldButton,
  LiquidPlayCluster,
  MorphActionButton,
  OrbitGlowButton,
  PrismRingButton,
  TactileRimButton,
} from "@/components/glassx";
import { useGlassX, type GlassMaterial } from "@/lib/glassx";
import {
  BACKDROP_OPTIONS,
  ShowcaseBackdrop,
  type BackdropId,
} from "./backdrops";

const MATERIAL_OPTIONS: { value: GlassMaterial; label: string }[] = [
  { value: "ios-clear", label: "iOS Clear" },
  { value: "macos-frosted", label: "Frosted" },
  { value: "obsidian", label: "Obsidian" },
  { value: "aurora", label: "Aurora" },
  { value: "clear", label: "Clear" },
];

export function GlassXShowcase() {
  const {
    material,
    setMaterial,
    optics,
    setOptics,
    resetOptics,
    tier,
    adaptivePerformance,
    setAdaptivePerformance,
  } = useGlassX();

  const [dark, setDark] = useState(true);
  const [backdrop, setBackdrop] = useState<BackdropId>("alpine");
  const [activeTab, setActiveTab] = useState("home");
  const [segment, setSegment] = useState("week");
  const [playing, setPlaying] = useState(true);
  const [volume, setVolume] = useState(54);
  const [brightness, setBrightness] = useState(74);
  const [focusOn, setFocusOn] = useState(true);
  const [torchOn, setTorchOn] = useState(false);
  const [lockOn, setLockOn] = useState(false);
  const [framework, setFramework] = useState("nextjs");
  const [quality, setQuality] = useState("ultra");
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [tags, setTags] = useState(["Liquid Glass", "React 19", "Full Rounded"]);
  const [notifications, setNotifications] = useState(true);
  const [autoSpecular, setAutoSpecular] = useState(true);
  const [skeletonMode, setSkeletonMode] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [alertDialogOpen, setAlertDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState("10:30 AM");
  const [comboVal, setComboVal] = useState("nextjs");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(2);
  const [otp, setOtp] = useState("4829");
  const [progress, setProgress] = useState(74);
  const [showAlert, setShowAlert] = useState(true);
  const [copied, setCopied] = useState(false);
  const [toasts, setToasts] = useState<GlassToastItem[]>([]);

  const showSection = (id: string) => category === "all" || category === id;

  const pushToast = (message: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
    }
  }, [dark]);

  const codeSnippet = `<GlassXProvider defaultMaterial="${material}" defaultOptics={{
  blur: ${optics.blur},
  frost: ${optics.frost.toFixed(2)},
  refraction: ${optics.refraction},
  bezel: ${optics.bezel},
  specular: ${optics.specular.toFixed(2)},
  dispersion: ${optics.dispersion.toFixed(2)},
  saturation: ${optics.saturation.toFixed(2)},
}}>
  <GlassButton variant="glass">Get Started</GlassButton>
</GlassXProvider>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippet);
      setCopied(true);
      pushToast("Copied GlassXProvider config!");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="relative min-h-dvh pb-16 text-[var(--gx-fg)]">
      <ShowcaseBackdrop id={backdrop} />

      {/* Unified Floating Glass Navbar — full-screen PC width */}
      <header className="sticky top-4 z-30 mx-auto w-full max-w-[1760px] px-4 sm:px-6 lg:px-10">
        <GlassSurface
          radius={999}
          refract
          specularFollow={autoSpecular}
          contentClassName="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-5"
        >
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="GlassX Logo"
              className="h-9 w-9 rounded-xl object-contain drop-shadow-[0_2px_10px_rgba(56,189,248,0.55)]"
            />
            <span className="text-base font-semibold tracking-tight">GlassX</span>
            <span className="hidden rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-[var(--gx-fg-muted)] sm:inline-flex">
              tier: {tier}
            </span>
            <nav className="ml-3 hidden items-center gap-1 md:flex">
              <Link
                href="/docs"
                className="rounded-full px-3 py-1 text-xs font-medium text-[var(--gx-fg-muted)] transition-colors hover:bg-white/15 hover:text-[var(--gx-fg)]"
              >
                Docs
              </Link>
              <Link
                href="/docs/components"
                className="rounded-full px-3 py-1 text-xs font-medium text-[var(--gx-fg-muted)] transition-colors hover:bg-white/15 hover:text-[var(--gx-fg)]"
              >
                Components
              </Link>
              <Link
                href="/docs/components/ai-elements"
                className="rounded-full px-3 py-1 text-xs font-medium text-[var(--gx-fg-muted)] transition-colors hover:bg-white/15 hover:text-[var(--gx-fg)]"
              >
                AI Elements
              </Link>
              <Link
                href="/docs/theming"
                className="rounded-full px-3 py-1 text-xs font-medium text-[var(--gx-fg-muted)] transition-colors hover:bg-white/15 hover:text-[var(--gx-fg)]"
              >
                Theming
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            {/* Backdrop swatches */}
            <div className="hidden items-center gap-1.5 rounded-full bg-black/15 px-2 py-1 dark:bg-white/10 sm:flex">
              {BACKDROP_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  title={opt.label}
                  aria-label={`Switch backdrop to ${opt.label}`}
                  onClick={() => setBackdrop(opt.id)}
                  className={`h-5 w-5 cursor-pointer rounded-full transition-transform duration-200 ${
                    backdrop === opt.id
                      ? "scale-110 ring-2 ring-white"
                      : "opacity-75 hover:scale-105 hover:opacity-100"
                  }`}
                  style={{ background: opt.swatch }}
                />
              ))}
            </div>

            <GlassButton
              size="icon"
              variant="ghost"
              aria-label="Toggle dark mode"
              onClick={() => setDark((d) => !d)}
              className="h-9 w-9"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </GlassButton>
          </div>
        </GlassSurface>
      </header>

      <main className="mx-auto w-full max-w-[1760px] space-y-10 px-4 pt-10 sm:px-6 sm:pt-14 lg:px-10">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <GlassSurface
            radius={999}
            refract={false}
            specularFollow={false}
            className="inline-flex"
            contentClassName="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium text-[var(--gx-fg)]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Unified Liquid Glass UI • Live Optics Synced
          </GlassSurface>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.35)] sm:text-6xl">
            Silky smooth glass that{" "}
            <span className="bg-gradient-to-r from-sky-100 via-white to-blue-200 bg-clip-text text-transparent">
              actually bends light.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:text-lg">
            One cohesive optical system — adjust any slider in the Live Optics Lab and
            every button, card, palette, and dock transforms in real time.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <GlassButton
              variant="accent"
              size="lg"
              onClick={() => setModalOpen(true)}
            >
              Open Glass Modal
            </GlassButton>
            <GlassButton
              variant="glass"
              size="lg"
              specularFollow={autoSpecular}
              onClick={handleCopy}
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied Config!" : "Copy Config"}
            </GlassButton>
            <GlassButton variant="danger" size="md">
              Danger
            </GlassButton>
            <GlassButton variant="ghost" size="md" className="text-white">
              Ghost
            </GlassButton>
          </div>
        </motion.section>

        {/* Main Workspace: Live Optics Lab + Signature Buttons side-by-side */}
        <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left: Live Optics Lab (sticky wide-screen sidebar) */}
          <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24">
            <GlassCard tilt={false} specularFollow={autoSpecular}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  </span>
                  <SlidersHorizontal className="ml-1 h-4 w-4 text-[var(--gx-fg-muted)]" />
                  <h2 className="text-base font-semibold">Live Optics Lab</h2>
                </div>
                <GlassButton size="sm" variant="ghost" onClick={resetOptics}>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </GlassButton>
              </div>

              {/* Material Presets */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {MATERIAL_OPTIONS.map((opt) => {
                  const active = material === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setMaterial(opt.value)}
                      className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                        active
                          ? "bg-[var(--gx-accent)] text-white shadow-[0_6px_18px_-4px_var(--gx-accent-glow)]"
                          : "bg-white/15 text-[var(--gx-fg)] hover:bg-white/25"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Global Optics Sliders */}
              <div className="mt-5 space-y-3.5">
                <GlassSlider
                  label="Blur"
                  min={0}
                  max={36}
                  step={1}
                  suffix="px"
                  value={optics.blur}
                  onChange={(v) => setOptics({ blur: v })}
                />
                <GlassSlider
                  label="Frost Tint"
                  min={0}
                  max={0.65}
                  step={0.01}
                  value={optics.frost}
                  onChange={(v) => setOptics({ frost: v })}
                />
                <GlassSlider
                  label="Refraction"
                  min={0}
                  max={40}
                  step={1}
                  value={optics.refraction}
                  onChange={(v) => setOptics({ refraction: v })}
                />
                <GlassSlider
                  label="Bezel Width"
                  min={8}
                  max={44}
                  step={1}
                  suffix="px"
                  value={optics.bezel}
                  onChange={(v) => setOptics({ bezel: v })}
                />
                <GlassSlider
                  label="Specular Light"
                  min={0}
                  max={0.9}
                  step={0.02}
                  value={optics.specular}
                  onChange={(v) => setOptics({ specular: v })}
                />
                <GlassSlider
                  label="Chromatic Dispersion"
                  min={0}
                  max={1}
                  step={0.05}
                  value={optics.dispersion}
                  onChange={(v) => setOptics({ dispersion: v })}
                />
                <GlassSlider
                  label="Saturation"
                  min={1}
                  max={2.4}
                  step={0.05}
                  suffix="×"
                  value={optics.saturation}
                  onChange={(v) => setOptics({ saturation: v })}
                />

                <div className="border-t border-white/15 pt-3">
                  <GlassSwitch
                    checked={skeletonMode}
                    onCheckedChange={(v) => {
                      setSkeletonMode(v);
                      pushToast(
                        v
                          ? "Auto Liquid Glass Skeleton ON ✨"
                          : "Auto Skeleton OFF"
                      );
                    }}
                    label="Auto Skeleton Mode"
                  />
                </div>
              </div>

              {/* Generated Config */}
              <div className="mt-5 rounded-2xl bg-black/25 p-3 text-[11px] font-mono text-white/90 backdrop-blur-sm">
                <div className="mb-1.5 flex items-center justify-between font-sans text-white/65">
                  <span>Provider Config</span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-1 hover:text-white"
                  >
                    {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <pre className="overflow-x-auto leading-relaxed">{codeSnippet}</pre>
              </div>
            </GlassCard>
          </div>

          {/* Right: Unified Pure Glass Components Gallery (full-screen PC canvas) */}
          <div className="space-y-6 lg:col-span-8 xl:col-span-9">
            {/* Category Filter Bar — sleek hidden scrollbar */}
            <div className="gx-no-scrollbar overflow-x-auto pb-1">
              <GlassSegmented
                value={category}
                onValueChange={setCategory}
                options={[
                  { value: "all", label: "All (75)" },
                  { value: "buttons", label: "Buttons" },
                  { value: "cards", label: "Cards" },
                  { value: "ai", label: "AI Elements" },
                  { value: "forms", label: "Forms" },
                  { value: "navigation", label: "Navigation" },
                  { value: "overlays", label: "Overlays" },
                  { value: "display", label: "Display" },
                  { value: "widgets", label: "Widgets" },
                ]}
              />
            </div>

            <GlassAutoSkeleton loading={skeletonMode} className="space-y-6">
            {/* 1. Pure Glass Signature Buttons */}
            {showSection("buttons") && (
            <GlassCard tilt={false} specularFollow={autoSpecular}>
              <div className="mb-5">
                <h2 className="text-lg font-semibold">Signature Glass Buttons</h2>
                <p className="mt-0.5 text-xs text-[var(--gx-fg-muted)]">
                  100% pure crystal glass buttons — zero dark fills, all synced to Live Optics Lab.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/[0.04] p-5">
                  <CrystalLensButton onClick={() => pushToast("CrystalLens clicked ✨")}>
                    Explore
                  </CrystalLensButton>
                  <span className="text-[11px] font-medium text-[var(--gx-fg-muted)]">
                    CrystalLens • Meniscus + Caustic
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/[0.04] p-5">
                  <TactileRimButton onClick={() => pushToast("Downloading GlassX...")}>
                    Get
                  </TactileRimButton>
                  <span className="text-[11px] font-medium text-[var(--gx-fg-muted)]">
                    TactileRim • 3D Bevel + Light Sweep
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/[0.04] p-5">
                  <AuroraPillButton onClick={() => pushToast("Thankyou chamthZ! ✨")}>
                    Thankyou chamthZ
                  </AuroraPillButton>
                  <span className="text-[11px] font-medium text-[var(--gx-fg-muted)]">
                    AuroraPill • Internal Mesh Glow
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/[0.04] p-5">
                  <PrismRingButton
                    icon={<Home className="h-5 w-5" />}
                    label="Home"
                    onClick={() => pushToast("PrismRing activated 🌈")}
                  />
                  <span className="text-[11px] font-medium text-[var(--gx-fg-muted)]">
                    PrismRing • Pure Glass + Chromatic Ring
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/[0.04] p-5">
                  <GlassArrowPill onClick={() => pushToast("Added to your project!")}>
                    I want it!
                  </GlassArrowPill>
                  <span className="text-[11px] font-medium text-[var(--gx-fg-muted)]">
                    GlassArrowPill • Glide CTA
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/[0.04] p-5">
                  <GlassFocusPill
                    icon={<Moon className="h-4 w-4" />}
                    label={focusOn ? "Focus On" : "Focus"}
                    active={focusOn}
                    onToggle={() => setFocusOn((v) => !v)}
                  />
                  <span className="text-[11px] font-medium text-[var(--gx-fg-muted)]">
                    GlassFocusPill • Toggle Pill
                  </span>
                </div>
              </div>

              {/* Creative Action & Motion Glass Buttons (+6) */}
              <div className="mt-6 border-t border-white/15 pt-5">
                <h3 className="text-sm font-semibold text-[var(--gx-fg)]">
                  Creative Animated Action Buttons
                </h3>
                <p className="mt-0.5 text-xs text-[var(--gx-fg-muted)]">
                  Click, hold, hover, or slide to experience liquid morphing physics.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/[0.04] p-5">
                    <MorphActionButton
                      label="Deploy App"
                      successLabel="Deployed!"
                      onComplete={() => pushToast("Morph action completed ✨")}
                    />
                    <span className="text-[11px] font-medium text-[var(--gx-fg-muted)]">
                      MorphAction • Pill → Circle Spinner
                    </span>
                  </div>

                  <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/[0.04] p-5">
                    <LiquidHoldButton
                      onConfirm={() => pushToast("Hold confirmed! 🔥")}
                    />
                    <span className="text-[11px] font-medium text-[var(--gx-fg-muted)]">
                      LiquidHold • Press & Hold Fill
                    </span>
                  </div>

                  <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/[0.04] p-5">
                    <OrbitGlowButton
                      onClick={() => pushToast("Orbit AI launched 🚀")}
                    >
                      Launch AI
                    </OrbitGlowButton>
                    <span className="text-[11px] font-medium text-[var(--gx-fg-muted)]">
                      OrbitGlow • Orbiting Border Comet
                    </span>
                  </div>

                  <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/[0.04] p-5">
                    <GlassLikeBurstButton
                      onToggle={(liked) =>
                        pushToast(liked ? "Liked with crystal burst! 💖" : "Unliked")
                      }
                    />
                    <span className="text-[11px] font-medium text-[var(--gx-fg-muted)]">
                      LikeBurst • Crystal Droplet Pop
                    </span>
                  </div>

                  <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/[0.04] p-5">
                    <GlassSplitRevealButton
                      onClick={() => pushToast("Welcome aboard! ✨")}
                    />
                    <span className="text-[11px] font-medium text-[var(--gx-fg-muted)]">
                      SplitReveal • Rolling Text Swap
                    </span>
                  </div>

                  <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/[0.04] p-5">
                    <GlassSlideConfirmButton
                      onUnlock={() => pushToast("Unlocked smoothly! 🔓")}
                    />
                    <span className="text-[11px] font-medium text-[var(--gx-fg-muted)]">
                      SlideConfirm • Drag Orb to Unlock
                    </span>
                  </div>
                </div>
              </div>
            </GlassCard>
            )}

            {/* 1b. Glass Cards Collection */}
            {showSection("cards") && (
            <div className="space-y-4">
              <div className="px-1">
                <h2 className="text-sm font-semibold text-white drop-shadow-sm">
                  Glass Cards Collection
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                <GlassProductCard
                  onAddToCart={(finish) =>
                    pushToast(`Added GlassX Air Pro (${finish}) to cart!`)
                  }
                />
                <GlassStatCard />
                <GlassProfileCard
                  onFollow={() => pushToast("Following ChamathZ! ✨")}
                />
                <GlassPricingCard
                  onSelect={() => pushToast("GlassX Pro selected! 🚀")}
                />
                <GlassFeatureCard />
              </div>
            </div>
            )}

            {/* 1c. GlassX AI Elements Suite */}
            {showSection("ai") && (
            <div className="space-y-5">
              <div className="px-1">
                <h2 className="text-sm font-semibold text-white drop-shadow-sm">
                  GlassX AI Elements Suite
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
                <div className="xl:col-span-7">
                  <GlassChat onNotify={(msg) => pushToast(msg)} />
                </div>
                <div className="space-y-5 xl:col-span-5">
                  <GlassAgentPlan
                    onApprove={() => pushToast("Agent tool approved ✨")}
                  />
                  <GlassFileTree />
                  <GlassTerminal />
                </div>
              </div>
            </div>
            )}

            {/* 2. iOS Liquid Glass Control Center Cluster & HorizonX Widgets */}
            {showSection("widgets") && (
            <div className="space-y-6">
              {/* Liquid Glass Image Slider */}
              <div className="space-y-2.5">
                <div className="px-1">
                  <h2 className="text-sm font-semibold text-white drop-shadow-sm">
                    Liquid Glass Image Slider
                  </h2>
                </div>
                <GlassImageSlider />
              </div>

              {/* Custom Liquid Glass ScrollArea */}
              <div className="space-y-2.5">
                <div className="px-1">
                  <h2 className="text-sm font-semibold text-white drop-shadow-sm">
                    Liquid Glass Scrollbar Area
                  </h2>
                </div>
                <GlassScrollArea height={210}>
                  <div className="space-y-2.5">
                    {[
                      { title: "v1.0 — Core Refraction Engine", note: "Canvas displacement map cache + shared SVG filter registry" },
                      { title: "v1.1 — Signature Crystal Buttons", note: "CrystalLens, TactileRim, AuroraPill & PrismRing" },
                      { title: "v1.2 — Full-Rounded Form Suite", note: "Inputs, Dropdown, Password, Checkbox, Radio, OTP & Badges" },
                      { title: "v1.3 — Framer Motion Liquid Physics", note: "Magnetic cursor pull, spring sliders & popLayout chips" },
                      { title: "v1.4 — Creative Morphing Actions", note: "Pill-to-circle spinner, hold-to-confirm & slide-to-unlock" },
                      { title: "v1.5 — Glass Scrollbar & Image Slider", note: "Floating spring crystal scroll rail & swipeable photo carousel" },
                    ].map((row) => (
                      <div
                        key={row.title}
                        className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 transition-colors hover:bg-white/[0.12]"
                      >
                        <p className="text-xs font-semibold text-[var(--gx-fg)]">
                          {row.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[var(--gx-fg-muted)]">
                          {row.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </GlassScrollArea>
              </div>

            <GlassCard tilt={false} specularFollow={autoSpecular}>
              <div className="mb-4">
                <h2 className="text-base font-semibold">Liquid Control Center</h2>
                <p className="mt-0.5 text-xs text-[var(--gx-fg-muted)]">
                  Pure glass icon orbs & interactive vertical brightness/volume sliders.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <GlassIconOrb
                    icon={<Lock className="h-5 w-5" />}
                    label="Rotation Lock"
                    active={lockOn}
                    onClick={() => setLockOn((v) => !v)}
                  />
                  <GlassIconOrb
                    icon={<Bell className="h-5 w-5" />}
                    label="Notifications"
                    active={notifications}
                    onClick={() => setNotifications((v) => !v)}
                  />
                  <GlassIconOrb
                    icon={<Flashlight className="h-5 w-5" />}
                    label="Flashlight"
                    active={torchOn}
                    onClick={() => setTorchOn((v) => !v)}
                  />
                  <GlassIconOrb
                    icon={<Camera className="h-5 w-5" />}
                    label="Camera"
                  />
                </div>

                <div className="flex items-center gap-3.5">
                  <GlassVerticalSlider
                    label="Brightness"
                    value={brightness}
                    onChange={setBrightness}
                    icon={<Sun className="h-5 w-5" />}
                  />
                  <GlassVerticalSlider
                    label="Volume"
                    value={volume}
                    onChange={setVolume}
                    icon={
                      volume === 0 ? (
                        <VolumeX className="h-5 w-5" />
                      ) : (
                        <Volume2 className="h-5 w-5" />
                      )
                    }
                  />
                </div>

                <div className="flex flex-col items-center gap-3">
                  <GlassIconOrb
                    icon={<Timer className="h-5 w-5" />}
                    label="Timer"
                  />
                  <LiquidPlayCluster
                    playing={playing}
                    onTogglePlay={() => setPlaying((p) => !p)}
                  />
                </div>
              </div>
            </GlassCard>

            {/* HorizonX Schedule + AI Prompt Bar + Dotted Liquid Sliders */}
            <div className="space-y-4">
              <GlassScheduleCard />
              <GlassPromptBar onSubmit={(text) => pushToast(`Sent: "${text}"`)} />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <LiquidDottedSlider
                  label="Volume"
                  value={volume}
                  onChange={setVolume}
                />
                <LiquidDottedSlider
                  label="Brightness"
                  value={brightness}
                  onChange={setBrightness}
                  displayValue={`${brightness}%`}
                />
              </div>
            </div>
            </div>
            )}

            {/* 3. Navigation & Disclosure (Tabs, Accordion, Breadcrumb, Pagination, Command) */}
            {showSection("navigation") && (
            <div className="space-y-6">
              <GlassCard tilt={false} specularFollow={autoSpecular}>
                <h2 className="text-base font-semibold">
                  Navigation & Disclosure
                </h2>
                <p className="mt-0.5 text-xs text-[var(--gx-fg-muted)]">
                  Tabs, Accordions, Breadcrumbs & Pagination — full-rounded & spring animated.
                </p>

                <div className="mt-5 space-y-5">
                  <GlassBreadcrumb
                    items={[
                      { label: "GlassX", onClick: () => pushToast("Home") },
                      { label: "Components", onClick: () => pushToast("Components") },
                      { label: "Liquid Optics" },
                    ]}
                  />

                  <GlassTabs
                    tabs={[
                      {
                        value: "optics",
                        label: "Optics",
                        icon: <Sparkles className="h-3.5 w-3.5" />,
                        content:
                          "Every GlassX tab panel inherits live blur, frost, specular rim, and saturation directly from GlassXProvider.",
                      },
                      {
                        value: "motion",
                        label: "Spring Motion",
                        icon: <Layers className="h-3.5 w-3.5" />,
                        content:
                          "Powered by Framer Motion (motion v12) with GPU compositor springs for silky 60/120fps interactions.",
                      },
                      {
                        value: "access",
                        label: "Accessibility",
                        icon: <Check className="h-3.5 w-3.5" />,
                        content:
                          "Full keyboard navigation, ARIA roles, ESC dismissal, and prefers-reduced-motion support built in.",
                      },
                    ]}
                  />

                  <GlassAccordion
                    items={[
                      {
                        id: "q1",
                        title: "Does Live Optics Lab update every component?",
                        content:
                          "Yes! All 33 GlassX components read directly from useGlassX(), so changing Blur, Frost, Specular, or Saturation updates the entire UI instantly.",
                      },
                      {
                        id: "q2",
                        title: "Does it work on Safari and Firefox?",
                        content:
                          "Yes — Chromium gets real SVG convex-bezel refraction while Safari and Firefox seamlessly fall back to crystal frosted glass with contrast guard.",
                      },
                    ]}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="text-xs text-[var(--gx-fg-muted)]">
                      Page {page} of 5
                    </span>
                    <GlassPagination
                      page={page}
                      totalPages={5}
                      onPageChange={setPage}
                    />
                  </div>

                  <GlassSeparator />

                  {/* iOS 26 Floating Glass Tab Bar — right beside Live Optics Lab */}
                  <div className="space-y-2.5">
                    <p className="text-xs font-medium text-[var(--gx-fg-muted)]">
                      iOS 26 Floating Glass Tab Bar
                    </p>
                    <div className="flex justify-center rounded-2xl border border-white/15 bg-white/[0.04] p-5">
                      <GlassTabBar
                        value={activeTab}
                        onValueChange={(v) => {
                          setActiveTab(v);
                          pushToast(`Switched tab: ${v}`);
                        }}
                        items={[
                          { value: "home", label: "Home", icon: <Home className="h-4 w-4" /> },
                          { value: "explore", label: "Explore", icon: <Compass className="h-4 w-4" /> },
                          {
                            value: "alerts",
                            label: "Alerts",
                            icon: <Bell className="h-4 w-4" />,
                            badge: notifications ? 3 : 0,
                          },
                          { value: "profile", label: "Profile", icon: <User className="h-4 w-4" /> },
                        ]}
                      />
                    </div>
                  </div>

                  <GlassSeparator />

                  <div className="flex flex-wrap items-start gap-5">
                    <GlassSidebar />
                    <div className="min-w-[200px] flex-1 space-y-3">
                      <GlassCollapsible title="Collapsible Optical Specs">
                        Every GlassX navigation surface supports keyboard focus,
                        collapsible spring motion, and live provider sync.
                      </GlassCollapsible>
                    </div>
                  </div>
                </div>
              </GlassCard>

              <div className="space-y-2.5">
                <div className="px-1">
                  <h2 className="text-sm font-semibold text-white drop-shadow-sm">
                    Spotlight Command Palette
                  </h2>
                </div>
                <GlassCommandPalette
                  onSelect={(item) => pushToast(`Opened ${item.label}`)}
                />
              </div>
            </div>
            )}

            {/* 4. Overlays (Modal, Drawer, Popover, Action Menu) */}
            {showSection("overlays") && (
            <GlassCard tilt={false} specularFollow={autoSpecular}>
              <h2 className="text-base font-semibold">
                Overlays, Drawer & Menus
              </h2>
              <p className="mt-0.5 text-xs text-[var(--gx-fg-muted)]">
                Spring-animated sheets, floating popovers & fluid hover action menus.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <GlassButton
                  variant="glass"
                  onClick={() => setModalOpen(true)}
                >
                  Open Modal
                </GlassButton>
                <GlassButton
                  variant="glass"
                  onClick={() => setDrawerOpen(true)}
                >
                  Open Slide Drawer
                </GlassButton>
                <GlassButton
                  variant="danger"
                  onClick={() => setAlertDialogOpen(true)}
                >
                  Alert Dialog
                </GlassButton>
                <GlassHoverCard triggerLabel="@chamathz (Hover)" />

                <GlassPopover
                  trigger={
                    <GlassButton variant="glass">Open Popover</GlassButton>
                  }
                >
                  <p className="text-sm font-semibold text-[var(--gx-fg)]">
                    GlassX Popover
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--gx-fg-muted)]">
                    Anchored floating glass card with spring scale & click-outside dismiss.
                  </p>
                </GlassPopover>

                <GlassActionMenu
                  trigger={
                    <GlassButton variant="glass">
                      <MoreHorizontal className="h-4 w-4" />
                      Action Menu
                    </GlassButton>
                  }
                  items={[
                    {
                      id: "copy",
                      label: "Copy Snippet",
                      icon: <Copy className="h-3.5 w-3.5" />,
                      shortcut: "⌘C",
                      onSelect: handleCopy,
                    },
                    {
                      id: "share",
                      label: "Share Link",
                      icon: <Share2 className="h-3.5 w-3.5" />,
                      shortcut: "⌘S",
                      onSelect: () => pushToast("Share link copied!"),
                    },
                    {
                      id: "settings",
                      label: "Optics Settings",
                      icon: <Settings className="h-3.5 w-3.5" />,
                      onSelect: () => setDrawerOpen(true),
                    },
                    {
                      id: "delete",
                      label: "Delete Item",
                      icon: <Trash2 className="h-3.5 w-3.5" />,
                      danger: true,
                      onSelect: () => pushToast("Item deleted"),
                    },
                  ]}
                />
              </div>

              <div className="mt-5">
                <GlassContextMenu
                  onAction={(label) => pushToast(`Context: ${label}`)}
                />
              </div>
            </GlassCard>
            )}

            {/* 5. Data Display & Feedback (Alerts, Progress, Avatars, Skeleton, Table) */}
            {showSection("display") && (
            <GlassCard tilt={false} specularFollow={autoSpecular}>
              <h2 className="text-base font-semibold">
                Data Display & Feedback
              </h2>
              <p className="mt-0.5 text-xs text-[var(--gx-fg-muted)]">
                Alerts, liquid progress bars, crystal avatars, skeletons & glass tables.
              </p>

              <div className="mt-5 space-y-5">
                {showAlert ? (
                  <GlassAlert
                    variant="success"
                    title="All 33 GlassX components synced"
                    description="Drag any Live Optics slider on the left to test real-time optical updates."
                    onDismiss={() => setShowAlert(false)}
                  />
                ) : (
                  <GlassButton
                    size="sm"
                    variant="glass"
                    onClick={() => setShowAlert(true)}
                  >
                    Restore Alert
                  </GlassButton>
                )}

                <div className="space-y-3">
                  <GlassProgress value={progress} label="Liquid Build Progress" />
                  <div className="flex gap-2">
                    <GlassButton
                      size="sm"
                      variant="glass"
                      onClick={() => setProgress((p) => Math.max(10, p - 20))}
                    >
                      -20%
                    </GlassButton>
                    <GlassButton
                      size="sm"
                      variant="glass"
                      onClick={() => setProgress((p) => Math.min(100, p + 20))}
                    >
                      +20%
                    </GlassButton>
                  </div>
                </div>

                {/* Avatars + Skeleton preview */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex -space-x-2.5">
                    <GlassAvatar
                      initials="GX"
                      online
                      gradient="linear-gradient(135deg, #38bdf8, #6366f1)"
                    />
                    <GlassAvatar
                      initials="AR"
                      online
                      gradient="linear-gradient(135deg, #f472b6, #fb923c)"
                    />
                    <GlassAvatar
                      initials="LK"
                      gradient="linear-gradient(135deg, #34d399, #0ea5e9)"
                    />
                    <GlassAvatar
                      initials="+9"
                      gradient="linear-gradient(135deg, #a78bfa, #ec4899)"
                    />
                  </div>

                  <div className="flex items-center gap-2.5">
                    <GlassSkeleton className="h-9 w-9" />
                    <div className="space-y-1.5">
                      <GlassSkeleton className="h-2.5 w-28" />
                      <GlassSkeleton className="h-2 w-20" />
                    </div>
                  </div>
                </div>

                <GlassTable
                  rows={[
                    {
                      id: "1",
                      name: "GlassSurface",
                      initials: "GS",
                      gradient: "linear-gradient(135deg, #38bdf8, #818cf8)",
                      role: "Core Optical Primitive",
                      status: "Active",
                      latency: "120fps",
                    },
                    {
                      id: "2",
                      name: "CrystalLensButton",
                      initials: "CL",
                      gradient: "linear-gradient(135deg, #f472b6, #fb923c)",
                      role: "SVG Refraction CTA",
                      status: "Syncing",
                      latency: "120fps",
                    },
                    {
                      id: "3",
                      name: "GlassTabBar",
                      initials: "TB",
                      gradient: "linear-gradient(135deg, #34d399, #06b6d4)",
                      role: "Floating Navigation",
                      status: "Active",
                      latency: "120fps",
                    },
                  ]}
                />

                <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
                  <GlassChart />
                  <GlassAreaChart />
                  <GlassDonutChart />
                </div>
                <GlassCodeBlock />

                {/* Spinner, Kbd & Separator */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-4">
                  <div className="flex items-center gap-3">
                    <GlassSpinner size="sm" />
                    <GlassSpinner size="md" />
                    <GlassSpinner size="lg" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <GlassKbd>⌘</GlassKbd>
                    <GlassKbd>⇧</GlassKbd>
                    <GlassKbd>K</GlassKbd>
                  </div>
                </div>

                <GlassEmpty
                  onAction={() => pushToast("Created new glass preset ✨")}
                />
              </div>
            </GlassCard>
            )}

            {/* Holographic Radial Menu + Media Player */}
            {showSection("widgets") && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <GlassCard tilt maxTilt={5} specularFollow={autoSpecular}>
                <div className="text-center">
                  <h2 className="text-base font-semibold">Holographic Radial Menu</h2>
                  <p className="mt-0.5 text-xs text-[var(--gx-fg-muted)]">
                    Hover tiles or click + to toggle
                  </p>
                </div>
                <GlassRadialMenu />
              </GlassCard>

              <GlassCard tilt maxTilt={6} specularFollow={autoSpecular}>
                <div className="flex items-center gap-3.5">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-lg"
                    style={{
                      background:
                        "linear-gradient(135deg, #0ea5e9 0%, #8b5cf6 55%, #f43f5e 100%)",
                    }}
                  >
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">Liquid Horizon</p>
                    <p className="truncate text-xs text-[var(--gx-fg-muted)]">
                      GlassX Sessions
                    </p>
                  </div>
                  <GlassButton size="icon" variant="ghost" aria-label="Favorite track">
                    <Heart className="h-4 w-4 text-pink-300" />
                  </GlassButton>
                </div>

                <div className="mt-5 flex items-center justify-center gap-2.5">
                  <GlassButton size="icon" variant="glass" aria-label="Previous">
                    <SkipBack className="h-4 w-4" />
                  </GlassButton>
                  <GlassButton
                    size="icon"
                    variant="accent"
                    aria-label={playing ? "Pause" : "Play"}
                    onClick={() => setPlaying((p) => !p)}
                    className="h-12 w-12"
                  >
                    {playing ? (
                      <Pause className="h-5 w-5" />
                    ) : (
                      <Play className="h-5 w-5 translate-x-0.5" />
                    )}
                  </GlassButton>
                  <GlassButton size="icon" variant="glass" aria-label="Next">
                    <SkipForward className="h-4 w-4" />
                  </GlassButton>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <Volume2 className="h-4 w-4 shrink-0 text-[var(--gx-fg-muted)]" />
                  <GlassSlider
                    value={volume}
                    onChange={setVolume}
                    min={0}
                    max={100}
                    suffix="%"
                    label="Volume"
                  />
                </div>
              </GlassCard>
            </div>
            )}

            {/* 6. Full-Rounded Basic Form Controls */}
            {showSection("forms") && (
            <GlassCard tilt={false} specularFollow={autoSpecular}>
              <h2 className="text-base font-semibold">
                Full-Rounded Inputs, Dropdown & Controls
              </h2>
              <p className="mt-0.5 text-xs text-[var(--gx-fg-muted)]">
                Every basic form control shaped as a smooth pill — 100% synced to Live Optics.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <GlassInput
                  icon={<Search className="h-4 w-4" />}
                  placeholder="Search glass components..."
                />
                <GlassInput
                  type="email"
                  icon={<Mail className="h-4 w-4" />}
                  placeholder="hello@glassx.dev"
                />
                <GlassPasswordInput placeholder="Enter password..." />
                <GlassDropdown
                  value={framework}
                  onValueChange={setFramework}
                  placeholder="Choose framework"
                  options={[
                    {
                      value: "nextjs",
                      label: "Next.js App Router",
                      icon: <Layers className="h-4 w-4" />,
                      badge: "v15",
                    },
                    {
                      value: "react",
                      label: "React + Vite",
                      icon: <Globe className="h-4 w-4" />,
                      badge: "v19",
                    },
                    {
                      value: "tailwind",
                      label: "Tailwind CSS",
                      icon: <Palette className="h-4 w-4" />,
                      badge: "v4",
                    },
                  ]}
                />
              </div>

              {/* Segmented + Radio + Checkbox + Switches */}
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-4">
                  <GlassSegmented
                    value={segment}
                    onValueChange={setSegment}
                    options={[
                      { value: "day", label: "Day" },
                      { value: "week", label: "Week" },
                      { value: "month", label: "Month" },
                    ]}
                  />
                  <GlassRadioGroup
                    value={quality}
                    onValueChange={setQuality}
                    options={[
                      { value: "eco", label: "Eco" },
                      { value: "balanced", label: "Balanced" },
                      { value: "ultra", label: "Ultra Glass" },
                    ]}
                  />
                  <GlassCheckbox
                    checked={agreeTerms}
                    onCheckedChange={setAgreeTerms}
                    label="Enable smooth spring animations"
                  />
                </div>

                <div className="space-y-3">
                  <GlassSwitch
                    checked={autoSpecular}
                    onCheckedChange={setAutoSpecular}
                    label="Cursor specular highlight"
                  />
                  <GlassSwitch
                    checked={notifications}
                    onCheckedChange={setNotifications}
                    label="Notification badges"
                  />
                  <GlassSwitch
                    checked={adaptivePerformance}
                    onCheckedChange={setAdaptivePerformance}
                    label="Adaptive GPU performance"
                  />
                </div>
              </div>

              {/* Date Picker, Time Picker & Combobox */}
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <GlassDatePicker
                  value={selectedDate}
                  onChange={(d) => {
                    setSelectedDate(d);
                    pushToast(`Date: ${d.toLocaleDateString()}`);
                  }}
                />
                <GlassTimePicker
                  value={selectedTime}
                  onChange={(t) => {
                    setSelectedTime(t);
                    pushToast(`Time: ${t}`);
                  }}
                />
                <GlassCombobox
                  value={comboVal}
                  onValueChange={setComboVal}
                  options={[
                    { value: "nextjs", label: "Next.js 15 App Router" },
                    { value: "react", label: "React 19" },
                    { value: "tailwind", label: "Tailwind CSS v4" },
                    { value: "motion", label: "Framer Motion v12" },
                    { value: "shadcn", label: "shadcn CLI Registry" },
                  ]}
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <GlassButtonGroup
                  items={[
                    { label: "Left", onClick: () => pushToast("Align Left") },
                    { label: "Center", onClick: () => pushToast("Align Center") },
                    { label: "Right", onClick: () => pushToast("Align Right") },
                  ]}
                />
                <GlassToggleGroup />
              </div>

              {/* Standalone Glass Calendar preview */}
              <div className="mt-5 flex justify-center sm:justify-start">
                <GlassCalendar
                  selected={selectedDate}
                  onSelect={(d) => setSelectedDate(d)}
                />
              </div>

              {/* Step Wizard Form & Drag-and-Drop File Dropzone */}
              <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-2">
                <GlassStepForm
                  onComplete={(summary) => pushToast(`Launched ${summary}! 🚀`)}
                />
                <GlassDropzone
                  onUpload={(count) =>
                    pushToast(`Added ${count} file${count > 1 ? "s" : ""} ✨`)
                  }
                />
              </div>

              {/* Textarea & Full-Rounded OTP Verification */}
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <GlassTextarea placeholder="Write a smooth note in pure glass..." />
                <div className="flex flex-col justify-center gap-2.5">
                  <span className="text-xs font-medium text-[var(--gx-fg-muted)]">
                    Full-Rounded OTP Code ({otp || "empty"})
                  </span>
                  <GlassOtpInput value={otp} onChange={setOtp} />
                </div>
              </div>

              {/* Badges & Tooltip row */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/15 pt-4">
                <GlassBadge dotColor="#4ade80">Live Optics</GlassBadge>
                <AnimatePresence mode="popLayout">
                  {tags.map((tag) => (
                    <GlassBadge
                      key={tag}
                      onRemove={() =>
                        setTags((prev) => prev.filter((t) => t !== tag))
                      }
                    >
                      {tag}
                    </GlassBadge>
                  ))}
                </AnimatePresence>
                <GlassTooltip content="Pure full-rounded Liquid Glass tooltip ✨">
                  <GlassButton size="sm" variant="glass">
                    Hover for Tooltip
                  </GlassButton>
                </GlassTooltip>
              </div>
            </GlassCard>
            )}
            </GlassAutoSkeleton>
          </div>
        </section>
      </main>

      {/* Floating Glass Toast Stack */}
      <GlassToastStack
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />

      {/* Destructive Glass Alert Dialog */}
      <GlassAlertDialog
        open={alertDialogOpen}
        onClose={() => setAlertDialogOpen(false)}
        onConfirm={() => pushToast("Preset deleted!")}
      />

      {/* Smooth Slide-In Glass Drawer */}
      <GlassDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="GlassX Drawer"
        description="Slide-in Liquid Glass sheet synced to your live optics."
        footer={
          <>
            <GlassButton variant="ghost" onClick={() => setDrawerOpen(false)}>
              Close
            </GlassButton>
            <GlassButton
              variant="accent"
              onClick={() => {
                setDrawerOpen(false);
                pushToast("Drawer settings saved!");
              }}
            >
              Save
            </GlassButton>
          </>
        }
      >
        <div className="space-y-4">
          <p className="leading-relaxed">
            Every GlassX overlay — Modals, Drawers, Popovers, Dropdowns, and
            Action Menus — automatically shares the exact blur, frost, rim
            specular, and saturation settings from your Live Optics Lab.
          </p>
          <GlassAlert
            variant="info"
            title="Pro Tip"
            description="Press ESC or click outside the sheet to dismiss smoothly."
          />
        </div>
      </GlassDrawer>

      {/* Smooth Spring Glass Modal */}
      <GlassModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Welcome to GlassX"
        description="Unified Liquid Glass optics — every surface synced to one Live Optics Lab."
        footer={
          <>
            <GlassButton variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </GlassButton>
            <GlassButton variant="accent" onClick={() => setModalOpen(false)}>
              Awesome!
            </GlassButton>
          </>
        }
      >
        <p className="leading-relaxed text-[var(--gx-fg-muted)]">
          Adjust any slider in the <strong>Live Optics Lab</strong> — blur, frost,
          convex-bezel refraction, specular sheen, chromatic dispersion, and saturation —
          and watch every component on the page respond in real time.
        </p>
      </GlassModal>
    </div>
  );
}
