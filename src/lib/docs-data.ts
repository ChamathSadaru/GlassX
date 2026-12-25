export interface DocComponentEntry {
  slug: string;
  name: string;
  category:
    | "Buttons"
    | "Cards"
    | "Forms"
    | "Navigation"
    | "Overlays"
    | "Display"
    | "Widgets"
    | "AI Elements";
  description: string;
  components: string[];
  installCmd: string;
  usageCode: string;
}

export const DOC_SECTIONS: DocComponentEntry[] = [
  {
    slug: "buttons",
    name: "Buttons & Actions",
    category: "Buttons",
    description:
      "Pure crystal glass buttons with magnetic cursor pull, double-meniscus caustics, chromatic rings, pill-to-circle morph spinners, hold-to-confirm, and slide-to-unlock.",
    components: [
      "GlassButton",
      "CrystalLensButton",
      "TactileRimButton",
      "AuroraPillButton",
      "PrismRingButton",
      "GlassArrowPill",
      "GlassFocusPill",
      "GlassIconOrb",
      "MorphActionButton",
      "LiquidHoldButton",
      "OrbitGlowButton",
      "GlassLikeBurstButton",
      "GlassSplitRevealButton",
      "GlassSlideConfirmButton",
      "GlassButtonGroup",
      "GlassToggleGroup",
    ],
    installCmd: "npx glassx add buttons",
    usageCode: `import {
  CrystalLensButton,
  MorphActionButton,
  AuroraPillButton,
} from "@/components/glassx";

export function Actions() {
  return (
    <div className="flex flex-wrap gap-3">
      <CrystalLensButton>Explore</CrystalLensButton>
      <AuroraPillButton>Thankyou chamthZ</AuroraPillButton>
      <MorphActionButton label="Deploy App" successLabel="Deployed!" />
    </div>
  );
}`,
  },
  {
    slug: "cards",
    name: "Glass Cards",
    category: "Cards",
    description:
      "3D magnetic tilt cards with 45° cut-crystal diagonal rims — including Product, Profile, Pricing, KPI Stat, and Feature spotlight cards.",
    components: [
      "GlassSurface",
      "GlassCard",
      "GlassProductCard",
      "GlassStatCard",
      "GlassProfileCard",
      "GlassPricingCard",
      "GlassFeatureCard",
    ],
    installCmd: "npx glassx add cards",
    usageCode: `import { GlassProductCard, GlassStatCard } from "@/components/glassx";

export function CardsDemo() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <GlassProductCard />
      <GlassStatCard />
    </div>
  );
}`,
  },
  {
    slug: "forms",
    name: "Forms & Inputs",
    category: "Forms",
    description:
      "Full-rounded Liquid Glass inputs, password fields, dropdowns, searchable combobox, date & time pickers, 3-step wizard forms, file dropzone, switches, checkboxes, and OTP inputs.",
    components: [
      "GlassInput",
      "GlassPasswordInput",
      "GlassTextarea",
      "GlassDropdown",
      "GlassCombobox",
      "GlassCalendar",
      "GlassDatePicker",
      "GlassTimePicker",
      "GlassStepForm",
      "GlassDropzone",
      "GlassSwitch",
      "GlassCheckbox",
      "GlassRadioGroup",
      "GlassOtpInput",
      "GlassSlider",
    ],
    installCmd: "npx glassx add forms",
    usageCode: `import {
  GlassInput,
  GlassDatePicker,
  GlassTimePicker,
  GlassDropzone,
} from "@/components/glassx";

export function FormDemo() {
  return (
    <div className="space-y-4">
      <GlassInput placeholder="hello@glassx.dev" />
      <GlassTimePicker value="10:30 AM" />
      <GlassDropzone />
    </div>
  );
}`,
  },
  {
    slug: "navigation",
    name: "Navigation & Disclosure",
    category: "Navigation",
    description:
      "iOS 26 floating Tab Bar, sliding Tabs, Segmented Control, collapsible Sidebar, Accordion, Breadcrumbs, Pagination, and Spotlight Command Palette.",
    components: [
      "GlassTabBar",
      "GlassTabs",
      "GlassSegmented",
      "GlassSidebar",
      "GlassAccordion",
      "GlassCollapsible",
      "GlassBreadcrumb",
      "GlassPagination",
      "GlassCommandPalette",
    ],
    installCmd: "npx glassx add navigation",
    usageCode: `import { GlassBreadcrumb, GlassTabs } from "@/components/glassx";

export function NavDemo() {
  return (
    <GlassBreadcrumb
      items={[{ label: "GlassX" }, { label: "Docs" }, { label: "Navigation" }]}
    />
  );
}`,
  },
  {
    slug: "overlays",
    name: "Overlays & Menus",
    category: "Overlays",
    description:
      "Spring-animated Modals, destructive Alert Dialogs, Slide-in Drawers, Popovers, Hover Cards, Action Menus, Right-click Context Menus, Tooltips, and Floating Toast stacks.",
    components: [
      "GlassModal",
      "GlassAlertDialog",
      "GlassDrawer",
      "GlassPopover",
      "GlassHoverCard",
      "GlassActionMenu",
      "GlassContextMenu",
      "GlassTooltip",
      "GlassToastStack",
    ],
    installCmd: "npx glassx add overlays",
    usageCode: `import { GlassPopover, GlassButton } from "@/components/glassx";

export function OverlayDemo() {
  return (
    <GlassPopover trigger={<GlassButton>Open Popover</GlassButton>}>
      <p className="text-sm font-semibold">Floating Glass Card</p>
    </GlassPopover>
  );
}`,
  },
  {
    slug: "display",
    name: "Data Display & Graphs",
    category: "Display",
    description:
      "Liquid Glass Bar, Area & Donut graphs, translucent Tables, Code Blocks, Alerts, Progress bars, Crystal Avatars, glowing SVG Spinners, Kbd caps, Badges, and Empty states.",
    components: [
      "GlassChart",
      "GlassAreaChart",
      "GlassDonutChart",
      "GlassTable",
      "GlassCodeBlock",
      "GlassAlert",
      "GlassProgress",
      "GlassAvatar",
      "GlassSpinner",
      "GlassSkeleton",
      "GlassBadge",
      "GlassKbd",
      "GlassSeparator",
      "GlassEmpty",
    ],
    installCmd: "npx glassx add display",
    usageCode: `import { GlassAreaChart, GlassDonutChart, GlassSpinner } from "@/components/glassx";

export function DisplayDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <GlassAreaChart />
      <GlassDonutChart />
    </div>
  );
}`,
  },
  {
    slug: "widgets",
    name: "Media, Scrollbar & Widgets",
    category: "Widgets",
    description:
      "Swipeable Liquid Glass Image Slider, custom floating GlassPageScrollbar & GlassScrollArea, Control Center vertical sliders, Dotted sliders, Schedule card, and Holographic Radial Menu.",
    components: [
      "GlassImageSlider",
      "GlassScrollArea",
      "GlassPageScrollbar",
      "GlassVerticalSlider",
      "LiquidDottedSlider",
      "LiquidPlayCluster",
      "GlassPromptBar",
      "GlassScheduleCard",
      "GlassRadialMenu",
    ],
    installCmd: "npx glassx add widgets",
    usageCode: `import { GlassImageSlider, GlassScrollArea } from "@/components/glassx";

export function WidgetsDemo() {
  return <GlassImageSlider />;
}`,
  },
  {
    slug: "ai-elements",
    name: "AI Elements",
    category: "AI Elements",
    description:
      "Complete Liquid Glass AI interface kit: Streaming Chat bubbles, Model Selector, collapsible Reasoning panel, Agent Plan & Tool confirmation, File Tree, and CLI Terminal.",
    components: [
      "GlassChat",
      "GlassModelSelector",
      "GlassReasoning",
      "GlassAgentPlan",
      "GlassFileTree",
      "GlassTerminal",
    ],
    installCmd: "npx glassx add ai-elements",
    usageCode: `import { GlassChat, GlassAgentPlan, GlassTerminal } from "@/components/glassx";

export function AIDemo() {
  return <GlassChat />;
}`,
  },
];
