export interface IndividualComponentDoc {
  slug: string;
  name: string;
  group: "Components" | "AI Elements";
  description: string;
  isNew?: boolean;
  usageCode: string;
}

export const INDIVIDUAL_COMPONENTS: IndividualComponentDoc[] = [
  // === Core & Signature Components (Alphabetical) ===
  {
    slug: "accordion",
    name: "Accordion",
    group: "Components",
    description: "A vertically stacked set of interactive Liquid Glass headings that smoothly reveal content.",
    usageCode: `import { GlassAccordion } from "@/components/glassx";

<GlassAccordion
  items={[
    { id: "1", title: "Live Optics Sync", content: "Updates in real time from GlassXProvider." },
    { id: "2", title: "Spring Motion", content: "Smooth GPU-composited Framer Motion springs." },
  ]}
/>`,
  },
  {
    slug: "alert",
    name: "Alert",
    group: "Components",
    description: "Displays a full-rounded translucent Liquid Glass callout banner for user attention.",
    usageCode: `import { GlassAlert } from "@/components/glassx";

<GlassAlert
  variant="success"
  title="Optics Synced"
  description="All GlassX surfaces updated cleanly."
/>`,
  },
  {
    slug: "alert-dialog",
    name: "Alert Dialog",
    group: "Components",
    description: "A modal Liquid Glass confirmation dialog that interrupts the user for critical actions.",
    usageCode: `import { GlassAlertDialog, GlassButton } from "@/components/glassx";

const [open, setOpen] = useState(false);
<GlassButton variant="danger" onClick={() => setOpen(true)}>Delete</GlassButton>
<GlassAlertDialog open={open} onClose={() => setOpen(false)} onConfirm={() => {}} />`,
  },
  {
    slug: "auto-skeleton",
    name: "Auto Skeleton",
    group: "Components",
    isNew: true,
    description: "Automatically transforms any nested JSX or card into an exact 1:1 shimmering Liquid Glass skeleton.",
    usageCode: `import { GlassAutoSkeleton, GlassProductCard } from "@/components/glassx";

<GlassAutoSkeleton loading={isLoading}>
  <GlassProductCard />
</GlassAutoSkeleton>`,
  },
  {
    slug: "avatar",
    name: "Avatar",
    group: "Components",
    description: "Pure crystal translucent circular avatar with luminous rim and glowing online status dot.",
    usageCode: `import { GlassAvatar } from "@/components/glassx";

<GlassAvatar initials="CZ" online gradient="linear-gradient(135deg, #38bdf8, #6366f1)" />`,
  },
  {
    slug: "badge",
    name: "Badge",
    group: "Components",
    description: "Full-rounded pure glass status pill with optional neon dot and animated remove button.",
    usageCode: `import { GlassBadge } from "@/components/glassx";

<GlassBadge dotColor="#4ade80">Live Optics</GlassBadge>`,
  },
  {
    slug: "breadcrumb",
    name: "Breadcrumb",
    group: "Components",
    description: "Displays the path to the current resource using a full-rounded Liquid Glass hierarchy pill.",
    usageCode: `import { GlassBreadcrumb } from "@/components/glassx";

<GlassBreadcrumb
  items={[{ label: "Home" }, { label: "Components" }, { label: "Breadcrumb" }]}
/>`,
  },
  {
    slug: "button",
    name: "Button",
    group: "Components",
    isNew: true,
    description: "Pure crystal glass buttons including CrystalLens, TactileRim, AuroraPill, PrismRing, and MorphAction spinner.",
    usageCode: `import {
  CrystalLensButton,
  AuroraPillButton,
  MorphActionButton,
} from "@/components/glassx";

<CrystalLensButton>Explore</CrystalLensButton>
<AuroraPillButton>Thankyou chamthZ</AuroraPillButton>
<MorphActionButton label="Deploy App" successLabel="Deployed!" />`,
  },
  {
    slug: "button-group",
    name: "Button Group",
    group: "Components",
    description: "A seamless joined full-rounded Liquid Glass capsule grouping related actions.",
    usageCode: `import { GlassButtonGroup } from "@/components/glassx";

<GlassButtonGroup items={[{ label: "Left" }, { label: "Center" }, { label: "Right" }]} />`,
  },
  {
    slug: "calendar",
    name: "Calendar",
    group: "Components",
    description: "Interactive monthly Liquid Glass calendar with spring-animated selected day orb.",
    usageCode: `import { GlassCalendar } from "@/components/glassx";

<GlassCalendar selected={date} onSelect={setDate} />`,
  },
  {
    slug: "card",
    name: "Card",
    group: "Components",
    description: "3D magnetic tilt Liquid Glass cards including Stat, Profile, Pricing, Feature, and Product presets.",
    usageCode: `import { GlassCard, GlassStatCard, GlassProfileCard } from "@/components/glassx";

<GlassStatCard />
<GlassProfileCard />`,
  },
  {
    slug: "carousel",
    name: "Carousel",
    group: "Components",
    isNew: true,
    description: "Swipeable Liquid Glass image slider with floating glass arrows, auto-play HUD, and expanding pill dots.",
    usageCode: `import { GlassImageSlider } from "@/components/glassx";

<GlassImageSlider />`,
  },
  {
    slug: "chart",
    name: "Chart",
    group: "Components",
    isNew: true,
    description: "Interactive Liquid Glass Bar, Curved Area, and Donut Ring graphs with spring hover readouts.",
    usageCode: `import { GlassChart, GlassAreaChart, GlassDonutChart } from "@/components/glassx";

<GlassChart />
<GlassAreaChart />
<GlassDonutChart />`,
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    group: "Components",
    description: "Full-rounded circular glass checkbox with spring checkmark pop animation.",
    usageCode: `import { GlassCheckbox } from "@/components/glassx";

<GlassCheckbox checked={checked} onCheckedChange={setChecked} label="Smooth springs" />`,
  },
  {
    slug: "code-block",
    name: "Code Block",
    group: "Components",
    isNew: true,
    description: "Pure translucent glass code viewer with traffic lights, filename header, and one-click copy.",
    usageCode: `import { GlassCodeBlock } from "@/components/glassx";

<GlassCodeBlock filename="demo.tsx" code="export default function App() {}" />`,
  },
  {
    slug: "collapsible",
    name: "Collapsible",
    group: "Components",
    description: "An interactive Liquid Glass disclosure panel that smoothly expands and collapses.",
    usageCode: `import { GlassCollapsible } from "@/components/glassx";

<GlassCollapsible title="Optical Specs">Details here...</GlassCollapsible>`,
  },
  {
    slug: "combobox",
    name: "Combobox",
    group: "Components",
    description: "Full-rounded searchable Liquid Glass autocomplete dropdown with live filtering.",
    usageCode: `import { GlassCombobox } from "@/components/glassx";

<GlassCombobox
  value={val}
  onValueChange={setVal}
  options={[{ value: "nextjs", label: "Next.js 15" }, { value: "react", label: "React 19" }]}
/>`,
  },
  {
    slug: "command",
    name: "Command",
    group: "Components",
    description: "Spotlight-style detached Liquid Glass command palette with glowing caret and spring row highlight.",
    usageCode: `import { GlassCommandPalette } from "@/components/glassx";

<GlassCommandPalette />`,
  },
  {
    slug: "context-menu",
    name: "Context Menu",
    group: "Components",
    description: "Displays a floating Liquid Glass action menu at the cursor when right-clicking a surface.",
    usageCode: `import { GlassContextMenu } from "@/components/glassx";

<GlassContextMenu onAction={(label) => console.log(label)} />`,
  },
  {
    slug: "date-picker",
    name: "Date Picker",
    group: "Components",
    description: "Full-rounded glass pill trigger paired with a floating spring-animated GlassCalendar.",
    usageCode: `import { GlassDatePicker } from "@/components/glassx";

<GlassDatePicker value={date} onChange={setDate} />`,
  },
  {
    slug: "dialog",
    name: "Dialog",
    group: "Components",
    description: "Spring-animated Liquid Glass modal dialog with blurred backdrop and ESC dismissal.",
    usageCode: `import { GlassModal, GlassButton } from "@/components/glassx";

<GlassModal open={open} onClose={() => setOpen(false)} title="GlassX Modal">
  Content
</GlassModal>`,
  },
  {
    slug: "drawer",
    name: "Drawer",
    group: "Components",
    description: "Smooth spring slide-in Liquid Glass side sheet for inspectors, carts, and settings.",
    usageCode: `import { GlassDrawer } from "@/components/glassx";

<GlassDrawer open={open} onClose={() => setOpen(false)} title="Settings">
  Drawer content
</GlassDrawer>`,
  },
  {
    slug: "dropdown-menu",
    name: "Dropdown Menu",
    group: "Components",
    description: "Floating Liquid Glass menu with fluid layoutId hover pill, icons, and keyboard shortcuts.",
    usageCode: `import { GlassActionMenu, GlassButton } from "@/components/glassx";

<GlassActionMenu
  trigger={<GlassButton>Actions</GlassButton>}
  items={[{ id: "copy", label: "Copy", shortcut: "⌘C" }]}
/>`,
  },
  {
    slug: "dropzone",
    name: "Dropzone",
    group: "Components",
    isNew: true,
    description: "Interactive drag-and-drop Liquid Glass file uploader with animated removable file pills.",
    usageCode: `import { GlassDropzone } from "@/components/glassx";

<GlassDropzone onUpload={(count) => console.log(count)} />`,
  },
  {
    slug: "empty",
    name: "Empty",
    group: "Components",
    description: "Clean Liquid Glass empty state card with floating glass icon orb and CTA.",
    usageCode: `import { GlassEmpty } from "@/components/glassx";

<GlassEmpty title="No items yet" onAction={() => {}} />`,
  },
  {
    slug: "hover-card",
    name: "Hover Card",
    group: "Components",
    description: "For sighted users to preview rich content behind a link or handle in floating glass.",
    usageCode: `import { GlassHoverCard } from "@/components/glassx";

<GlassHoverCard triggerLabel="@chamathz" />`,
  },
  {
    slug: "input",
    name: "Input",
    group: "Components",
    description: "Full-rounded Liquid Glass text, search, email, and password inputs with focus rim glow.",
    usageCode: `import { GlassInput, GlassPasswordInput } from "@/components/glassx";

<GlassInput placeholder="hello@glassx.dev" />
<GlassPasswordInput placeholder="Password..." />`,
  },
  {
    slug: "input-otp",
    name: "Input OTP",
    group: "Components",
    description: "Accessible 6-slot circular full-rounded Liquid Glass one-time passcode input.",
    usageCode: `import { GlassOtpInput } from "@/components/glassx";

<GlassOtpInput value={otp} onChange={setOtp} />`,
  },
  {
    slug: "kbd",
    name: "Kbd",
    group: "Components",
    description: "Full-rounded tactile glass keyboard shortcut keycaps.",
    usageCode: `import { GlassKbd } from "@/components/glassx";

<div className="flex gap-1.5">
  <GlassKbd>⌘</GlassKbd>
  <GlassKbd>K</GlassKbd>
</div>`,
  },
  {
    slug: "pagination",
    name: "Pagination",
    group: "Components",
    description: "Full-rounded circular glass page orbs with smooth layoutId active indicator.",
    usageCode: `import { GlassPagination } from "@/components/glassx";

<GlassPagination page={page} totalPages={5} onPageChange={setPage} />`,
  },
  {
    slug: "popover",
    name: "Popover",
    group: "Components",
    description: "Displays rich floating Liquid Glass content anchored to any trigger button.",
    usageCode: `import { GlassPopover, GlassButton } from "@/components/glassx";

<GlassPopover trigger={<GlassButton>Open Popover</GlassButton>}>
  Floating content
</GlassPopover>`,
  },
  {
    slug: "product-card",
    name: "Product Card",
    group: "Components",
    isNew: true,
    description: "E-commerce Liquid Glass product card with finish swatches, rating pill, and MorphActionButton cart CTA.",
    usageCode: `import { GlassProductCard } from "@/components/glassx";

<GlassProductCard onAddToCart={(finish) => console.log(finish)} />`,
  },
  {
    slug: "progress",
    name: "Progress",
    group: "Components",
    description: "Full-rounded glowing liquid glass progress bar animated with Framer Motion springs.",
    usageCode: `import { GlassProgress } from "@/components/glassx";

<GlassProgress value={76} label="Build Progress" />`,
  },
  {
    slug: "radial-menu",
    name: "Radial Menu",
    group: "Components",
    description: "Holographic iridescent fan-out glass radial menu triggered from a floating + orb.",
    usageCode: `import { GlassRadialMenu } from "@/components/glassx";

<GlassRadialMenu />`,
  },
  {
    slug: "radio-group",
    name: "Radio Group",
    group: "Components",
    description: "Full-rounded Liquid Glass pill radio options with spring dot transition.",
    usageCode: `import { GlassRadioGroup } from "@/components/glassx";

<GlassRadioGroup
  value={val}
  onValueChange={setVal}
  options={[{ value: "eco", label: "Eco" }, { value: "ultra", label: "Ultra Glass" }]}
/>`,
  },
  {
    slug: "scroll-area",
    name: "Scroll Area",
    group: "Components",
    isNew: true,
    description: "Scrollable container with a spring-animated floating Liquid Glass crystal thumb rail.",
    usageCode: `import { GlassScrollArea } from "@/components/glassx";

<GlassScrollArea height={200}>{children}</GlassScrollArea>`,
  },
  {
    slug: "segmented",
    name: "Segmented",
    group: "Components",
    description: "Full-rounded glass segmented control with smooth layoutId sliding pill.",
    usageCode: `import { GlassSegmented } from "@/components/glassx";

<GlassSegmented
  value={val}
  onValueChange={setVal}
  options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }]}
/>`,
  },
  {
    slug: "select",
    name: "Select",
    group: "Components",
    description: "Full-rounded Liquid Glass select dropdown with fluid hover pill and badges.",
    usageCode: `import { GlassDropdown } from "@/components/glassx";

<GlassDropdown
  value={val}
  onValueChange={setVal}
  options={[{ value: "next", label: "Next.js 15" }, { value: "react", label: "React 19" }]}
/>`,
  },
  {
    slug: "separator",
    name: "Separator",
    group: "Components",
    description: "Luminous gradient crystal hairline divider for cleanly separating glass sections.",
    usageCode: `import { GlassSeparator } from "@/components/glassx";

<GlassSeparator />`,
  },
  {
    slug: "sidebar",
    name: "Sidebar",
    group: "Components",
    description: "Collapsible mini/expanded Liquid Glass navigation sidebar with layoutId active indicator.",
    usageCode: `import { GlassSidebar } from "@/components/glassx";

<GlassSidebar />`,
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    group: "Components",
    description: "Pulsing translucent Liquid Glass placeholder shapes for custom loading states.",
    usageCode: `import { GlassSkeleton } from "@/components/glassx";

<GlassSkeleton className="h-10 w-44" />`,
  },
  {
    slug: "slider",
    name: "Slider",
    group: "Components",
    description: "Liquid mercury spring sliders including standard, vertical Control Center, and dotted pill variants.",
    usageCode: `import { GlassSlider, GlassVerticalSlider, LiquidDottedSlider } from "@/components/glassx";

<LiquidDottedSlider label="Volume" value={54} onChange={setVolume} />`,
  },
  {
    slug: "spinner",
    name: "Spinner",
    group: "Components",
    description: "Crisp luminous SVG crystal spinning ring in small, medium, and large sizes.",
    usageCode: `import { GlassSpinner } from "@/components/glassx";

<GlassSpinner size="md" />`,
  },
  {
    slug: "step-form",
    name: "Step Form",
    group: "Components",
    isNew: true,
    description: "Animated 3-step Liquid Glass wizard form with progress connectors and MorphAction launch.",
    usageCode: `import { GlassStepForm } from "@/components/glassx";

<GlassStepForm onComplete={(summary) => console.log(summary)} />`,
  },
  {
    slug: "switch",
    name: "Switch",
    group: "Components",
    description: "Pure translucent Liquid Glass capsule track with luminous crystal orb thumb.",
    usageCode: `import { GlassSwitch } from "@/components/glassx";

<GlassSwitch checked={on} onCheckedChange={setOn} label="Enable Glass" />`,
  },
  {
    slug: "tab-bar",
    name: "Tab Bar",
    group: "Components",
    description: "iOS 26 style floating Liquid Glass tab bar with morphing pill lens and notification badges.",
    usageCode: `import { GlassTabBar } from "@/components/glassx";

<GlassTabBar value={tab} onValueChange={setTab} items={items} />`,
  },
  {
    slug: "table",
    name: "Table",
    group: "Components",
    description: "Translucent Liquid Glass data table with smooth hover rows, crystal avatars, and status pills.",
    usageCode: `import { GlassTable } from "@/components/glassx";

<GlassTable rows={rows} />`,
  },
  {
    slug: "tabs",
    name: "Tabs",
    group: "Components",
    description: "Full tab panel system with sliding glass pill and spring fade content transitions.",
    usageCode: `import { GlassTabs } from "@/components/glassx";

<GlassTabs tabs={[{ value: "a", label: "Optics", content: "Live optics" }]} />`,
  },
  {
    slug: "textarea",
    name: "Textarea",
    group: "Components",
    description: "Rounded Liquid Glass multi-line input with live character counter and focus rim glow.",
    usageCode: `import { GlassTextarea } from "@/components/glassx";

<GlassTextarea placeholder="Write something..." />`,
  },
  {
    slug: "time-picker",
    name: "Time Picker",
    group: "Components",
    isNew: true,
    description: "Full-rounded Liquid Glass time picker with spring Hour, Minute, and AM/PM glass popup.",
    usageCode: `import { GlassTimePicker } from "@/components/glassx";

<GlassTimePicker value={time} onChange={setTime} />`,
  },
  {
    slug: "toggle-group",
    name: "Toggle Group",
    group: "Components",
    description: "Multi-select full-rounded Liquid Glass formatting toggle pills.",
    usageCode: `import { GlassToggleGroup } from "@/components/glassx";

<GlassToggleGroup />`,
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    group: "Components",
    description: "Full-rounded floating Liquid Glass tooltip pill with spring entrance on hover/focus.",
    usageCode: `import { GlassTooltip, GlassButton } from "@/components/glassx";

<GlassTooltip content="Pure Liquid Glass">
  <GlassButton>Hover me</GlassButton>
</GlassTooltip>`,
  },

  // === AI Elements (Alphabetical) ===
  {
    slug: "agent-plan",
    name: "Agent Plan",
    group: "AI Elements",
    isNew: true,
    description: "AI agent step tracker with live GlassSpinner and Approve/Skip tool confirmation buttons.",
    usageCode: `import { GlassAgentPlan } from "@/components/glassx";

<GlassAgentPlan onApprove={() => console.log("Approved")} />`,
  },
  {
    slug: "chat",
    name: "Chat",
    group: "AI Elements",
    isNew: true,
    description: "Complete Liquid Glass AI chat with streaming bubbles, suggestion chips, and prompt bar.",
    usageCode: `import { GlassChat } from "@/components/glassx";

<GlassChat />`,
  },
  {
    slug: "file-tree",
    name: "File Tree",
    group: "AI Elements",
    description: "Interactive expandable Liquid Glass workspace file tree with active file pill.",
    usageCode: `import { GlassFileTree } from "@/components/glassx";

<GlassFileTree />`,
  },
  {
    slug: "model-selector",
    name: "Model Selector",
    group: "AI Elements",
    description: "Full-rounded AI model picker pill with badges and spring dropdown.",
    usageCode: `import { GlassModelSelector } from "@/components/glassx";

<GlassModelSelector value={model} onChange={setModel} />`,
  },
  {
    slug: "prompt-input",
    name: "Prompt Input",
    group: "AI Elements",
    description: "HorizonX-inspired AI prompt capsule with chromatic send orb, waveform icon, and clear button.",
    usageCode: `import { GlassPromptBar } from "@/components/glassx";

<GlassPromptBar onSubmit={(text) => console.log(text)} />`,
  },
  {
    slug: "reasoning",
    name: "Reasoning",
    group: "AI Elements",
    description: "Collapsible Chain-of-Thought Liquid Glass panel displaying AI reasoning steps.",
    usageCode: `import { GlassReasoning } from "@/components/glassx";

<GlassReasoning />`,
  },
  {
    slug: "terminal",
    name: "Terminal",
    group: "AI Elements",
    description: "Pure translucent Liquid Glass CLI output viewer with copy button.",
    usageCode: `import { GlassTerminal } from "@/components/glassx";

<GlassTerminal />`,
  },
];
