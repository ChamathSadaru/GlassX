<div align="center">
  <img src="./public/logo.png" alt="GlassX Logo" width="110" height="110" />

  <h1>GlassX UI</h1>

  <p>
    <strong>Silky smooth Liquid Glass UI component library for React &amp; Next.js</strong><br />
    75+ pure crystal glass components with live SVG convex-bezel refraction, Framer Motion spring physics, AI Elements, and zero-effort Auto Liquid Glass Skeletons.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 15" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Motion-v12-FF4D8D?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/Components-75%2B-818CF8?style=flat-square" alt="75+ Components" />
    <img src="https://img.shields.io/badge/License-MIT-4ADE80?style=flat-square" alt="MIT License" />
  </p>

  <p>
    <a href="#-features">Features</a> •
    <a href="#-quick-start">Quick Start</a> •
    <a href="#-auto-liquid-glass-skeleton">Auto Skeleton</a> •
    <a href="#-component-catalog">Components</a> •
    <a href="#-live-optics--theming">Live Optics</a> •
    <a href="#-local-development">Local Dev</a>
  </p>
</div>

---

## ✨ Features

- **Real SVG Convex-Bezel Refraction** — Offscreen canvas displacement maps cached by quantized dimensions and served from a single hidden SVG `<defs>` registry (zero WebGL required).
- **One Central Optics Engine (`GlassXProvider`)** — Tune **Blur, Frost Tint, Refraction, Bezel Width, Specular Light, Chromatic Dispersion, and Saturation** in one place and all 75+ components update live in unison.
- **45° Cut-Crystal Specular Rims** — Pure luminous glass aesthetic with diagonal light-catching borders (`mask-composite: exclude`) and zero muddy opaque fills.
- **120fps Framer Motion Liquid Physics** — Magnetic cursor pull on signature buttons, spring-driven mercury sliders, `layoutId` morphing pills, and instant frame-1 backdrop blur via `MotionGlassSurface`.
- **Auto Liquid Glass Skeleton (Exclusive)** — Add `loading={true}` to any `GlassCard`, `GlassSurface`, or `<GlassAutoSkeleton>` wrapper and every nested heading, button, input, and badge automatically turns into an exact **1:1 shimmering Liquid Glass skeleton** with zero extra JSX.
- **Cross-Browser Adaptive Tiers** — Live SVG refraction on Chromium, automatic contrast-guarded crystal frost on Safari & Firefox, and `prefers-reduced-motion` / `prefers-reduced-transparency` safety.
- **Built-in shadcn-Style Documentation Site** — Full 3-column `/docs` site with searchable alphabetical component pages, framed live previews, `View Code` toggles, and `pnpm / npm / yarn / bun` CLI tabs.

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install @chamathz/glassx motion lucide-react
```

### 2. Import GlassX styles & wrap your app in `<GlassXProvider>`

```tsx
import "@chamathz/glassx/styles.css";
import { GlassXProvider, GlassPageScrollbar } from "@chamathz/glassx";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <GlassXProvider
          defaultMaterial="ios-clear"
          defaultOptics={{
            blur: 14,
            frost: 0.14,
            refraction: 20,
            bezel: 20,
            specular: 0.44,
            dispersion: 0,
            saturation: 1.75,
          }}
        >
          {children}
          <GlassPageScrollbar />
        </GlassXProvider>
      </body>
    </html>
  );
}
```

### 3. Drop in pure Liquid Glass components (Full or Subpath Imports)

```tsx
// Import from root OR individual subpaths for minimal bundle size:
import { CrystalLensButton, AuroraPillButton } from "@chamathz/glassx/signature-buttons";
import { MorphActionButton } from "@chamathz/glassx/creative-buttons";
import { GlassProductCard } from "@chamathz/glassx/cards";

export function Hero() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <CrystalLensButton>Explore</CrystalLensButton>
      <AuroraPillButton>Thankyou chamthZ</AuroraPillButton>
      <MorphActionButton label="Deploy App" successLabel="Deployed!" />
      <GlassProductCard />
    </div>
  );
}
```

---

## 🦴 Auto Liquid Glass Skeleton

Never hand-craft duplicate skeleton screens again. GlassX turns **any** real layout into an exact 1:1 shimmering Liquid Glass skeleton with zero layout shift:

```tsx
import { GlassCard, GlassAutoSkeleton, GlassProductCard } from "@chamathz/glassx";

// 1. Prop on any GlassCard or GlassSurface
<GlassCard loading={isLoading}>
  <h3>GlassX Air Pro</h3>
  <p>Exact 1:1 Liquid Glass shimmer skeleton.</p>
</GlassCard>

// 2. Wrapper around any component tree
<GlassAutoSkeleton loading={isLoading}>
  <GlassProductCard />
</GlassAutoSkeleton>

// 3. Plain CSS utility class
<div className={isLoading ? "gx-loading" : ""}>...</div>
```

---

## 🧩 Component Catalog

| Category | Included Components |
| --- | --- |
| **Core Primitives** | `GlassSurface`, `MotionGlassSurface`, `GlassCard`, `GlassAutoSkeleton`, `GlassXProvider` |
| **Signature & Action Buttons** | `GlassButton`, `CrystalLensButton`, `TactileRimButton`, `AuroraPillButton`, `PrismRingButton`, `GlassArrowPill`, `GlassFocusPill`, `GlassIconOrb`, `MorphActionButton`, `LiquidHoldButton`, `OrbitGlowButton`, `GlassLikeBurstButton`, `GlassSplitRevealButton`, `GlassSlideConfirmButton`, `GlassButtonGroup`, `GlassToggleGroup` |
| **Cards** | `GlassProductCard`, `GlassStatCard`, `GlassProfileCard`, `GlassPricingCard`, `GlassFeatureCard` |
| **Forms & Inputs** | `GlassInput`, `GlassPasswordInput`, `GlassTextarea`, `GlassDropdown`, `GlassCombobox`, `GlassCalendar`, `GlassDatePicker`, `GlassTimePicker`, `GlassStepForm`, `GlassDropzone`, `GlassSwitch`, `GlassCheckbox`, `GlassRadioGroup`, `GlassOtpInput`, `GlassSlider` |
| **Navigation & Disclosure** | `GlassTabBar`, `GlassTabs`, `GlassSegmented`, `GlassSidebar`, `GlassAccordion`, `GlassCollapsible`, `GlassBreadcrumb`, `GlassPagination`, `GlassCommandPalette` |
| **Overlays & Menus** | `GlassModal`, `GlassAlertDialog`, `GlassDrawer`, `GlassPopover`, `GlassHoverCard`, `GlassActionMenu`, `GlassContextMenu`, `GlassTooltip`, `GlassToastStack` |
| **Data Display & Graphs** | `GlassChart` (Bar), `GlassAreaChart`, `GlassDonutChart`, `GlassTable`, `GlassCodeBlock`, `GlassAlert`, `GlassProgress`, `GlassAvatar`, `GlassSpinner`, `GlassSkeleton`, `GlassBadge`, `GlassKbd`, `GlassSeparator`, `GlassEmpty` |
| **Media & Widgets** | `GlassImageSlider`, `GlassScrollArea`, `GlassPageScrollbar`, `GlassVerticalSlider`, `LiquidDottedSlider`, `LiquidPlayCluster`, `GlassPromptBar`, `GlassScheduleCard`, `GlassRadialMenu` |
| **AI Elements** | `GlassChat`, `GlassModelSelector`, `GlassReasoning`, `GlassAgentPlan`, `GlassFileTree`, `GlassTerminal` |

---

## 🎛 Live Optics & Browser Support

| Tier | Browsers | Rendering Pipeline |
| --- | --- | --- |
| **`refraction`** | Chrome, Edge, Brave, Arc, Opera | Live `backdrop-filter: url(#gx-filter) blur() saturate()` + cached convex bezel map |
| **`frost`** | Safari, Firefox | Automatic contrast-guarded crystal frost + 45° diagonal cut-crystal rim |
| **`clear`** | `prefers-reduced-transparency` | Crisp tinted rim surface with zero backdrop filter overhead |

Included material presets: `ios-clear` • `macos-frosted` • `obsidian` • `aurora` • `clear`

---

## 💻 Local Development

```bash
# Install dependencies
npm install

# Run Live Optics Playground (/) + Documentation Site (/docs)
npm run dev

# Production build & type check
npm run build
```

- **Live Optics Playground:** `http://localhost:3000`
- **Documentation Site:** `http://localhost:3000/docs`
- **Auto Skeleton Docs:** `http://localhost:3000/docs/auto-skeleton`

---

## 📄 License

MIT © [ChamathZ](https://github.com/chamathz)
