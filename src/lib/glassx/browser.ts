import type { GlassTier } from "./types";

/**
 * Detects whether the current browser supports `backdrop-filter: url(#svg-filter)`
 * (Chromium-based browsers).
 * Note: Chrome's UA always contains "Safari/537.36", whereas true Safari never contains "Chrome".
 */
export function detectGlassTier(): GlassTier {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return "frost";
  }

  if (window.matchMedia?.("(prefers-reduced-transparency: reduce)").matches) {
    return "clear";
  }

  const ua = navigator.userAgent;
  const isFirefox = /Firefox|FxiOS/i.test(ua);
  const isChromium =
    !isFirefox && /Chrome|Chromium|Edg|Brave|OPR|Vivaldi|CriOS/i.test(ua);

  const supportsBackdropFilter =
    typeof CSS !== "undefined" &&
    (CSS.supports("backdrop-filter", "blur(4px)") ||
      CSS.supports("-webkit-backdrop-filter", "blur(4px)"));

  if (!supportsBackdropFilter) {
    return "clear";
  }

  if (isChromium && CSS.supports("backdrop-filter", "url(#gx-test)")) {
    return "refraction";
  }

  return "frost";
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
}
