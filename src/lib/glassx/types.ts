export type GlassMaterial = "ios-clear" | "macos-frosted" | "obsidian" | "aurora" | "clear";

export type GlassTier = "refraction" | "frost" | "clear";

export interface GlassOptics {
  /** Base backdrop blur in px */
  blur: number;
  /** Frost/tint opacity (0 to 1) */
  frost: number;
  /** Refraction displacement scale (0 to 40) */
  refraction: number;
  /** Bezel thickness as fraction or px (8 to 48) */
  bezel: number;
  /** Specular highlight intensity (0 to 1) */
  specular: number;
  /** Chromatic dispersion strength (0 to 1). Note: >0 uses 3-channel RGB shift */
  dispersion: number;
  /** Backdrop saturation multiplier (1 to 2.2) */
  saturation: number;
}

export interface GlassThemeConfig {
  material: GlassMaterial;
  optics: GlassOptics;
  /** When true, automatically disables heavy dispersion on low-tier/reduced-motion */
  adaptivePerformance: boolean;
}

export const MATERIAL_PRESETS: Record<GlassMaterial, Partial<GlassOptics>> = {
  "ios-clear": {
    blur: 14,
    frost: 0.14,
    refraction: 20,
    bezel: 20,
    specular: 0.44,
    dispersion: 0,
    saturation: 1.75,
  },
  "macos-frosted": {
    blur: 22,
    frost: 0.24,
    refraction: 12,
    bezel: 18,
    specular: 0.34,
    dispersion: 0,
    saturation: 1.55,
  },
  obsidian: {
    blur: 18,
    frost: 0.34,
    refraction: 16,
    bezel: 20,
    specular: 0.36,
    dispersion: 0,
    saturation: 1.45,
  },
  aurora: {
    blur: 16,
    frost: 0.18,
    refraction: 24,
    bezel: 24,
    specular: 0.56,
    dispersion: 0.25,
    saturation: 1.9,
  },
  clear: {
    blur: 2,
    frost: 0.08,
    refraction: 24,
    bezel: 22,
    specular: 0.48,
    dispersion: 0,
    saturation: 1.35,
  },
};

export const DEFAULT_OPTICS: GlassOptics = {
  blur: 14,
  frost: 0.14,
  refraction: 20,
  bezel: 20,
  specular: 0.44,
  dispersion: 0,
  saturation: 1.75,
};

export const GLASS_SPRINGS = {
  /** Snappy liquid drop press */
  press: { type: "spring" as const, stiffness: 460, damping: 30, mass: 0.75 },
  /** Smooth pill morph & slide */
  pill: { type: "spring" as const, stiffness: 380, damping: 32, mass: 0.85 },
  /** Modal / sheet entrance */
  sheet: { type: "spring" as const, stiffness: 340, damping: 30, mass: 0.9 },
  /** Soft tilt settle */
  tilt: { type: "spring" as const, stiffness: 240, damping: 24, mass: 0.7 },
  /** Liquid mercury slider glide */
  liquid: { stiffness: 320, damping: 30, mass: 0.65 },
  /** Subtle magnetic button pull */
  magnetic: { stiffness: 280, damping: 22, mass: 0.55 },
};
