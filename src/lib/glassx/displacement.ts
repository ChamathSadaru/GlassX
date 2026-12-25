/**
 * Generates a rounded-rectangle convex-bezel displacement map on an offscreen canvas.
 * Red channel = X displacement (128 = neutral)
 * Green channel = Y displacement (128 = neutral)
 *
 * Results are cached by quantized (width, height, radius, bezel) so multiple components
 * of the same size share a single data URL with zero redundant canvas work.
 */

const mapCache = new Map<string, string>();
const MAX_CACHE_SIZE = 48;

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

/**
 * Signed distance to a rounded rectangle centered at (0, 0).
 * Negative inside, 0 on border, positive outside.
 */
function roundedRectSDF(
  px: number,
  py: number,
  hw: number,
  hh: number,
  r: number
): number {
  const qx = Math.abs(px) - hw + r;
  const qy = Math.abs(py) - hh + r;
  const ox = Math.max(qx, 0);
  const oy = Math.max(qy, 0);
  return Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - r;
}

/**
 * Smooth squircle-like convex surface slope along the glass bezel.
 * Produces crisp edge bending without muddying the center.
 */
function bezelProfile(t: number): number {
  // t = 0 at outer edge, t = 1 at end of bezel (flat interior)
  const clamped = clamp(t, 0, 1);
  // Convex circular arc derivative approximation
  return Math.pow(1 - clamped, 2.2) * Math.sin(clamped * Math.PI * 0.5 + 0.35);
}

export interface DisplacementMapParams {
  width: number;
  height: number;
  radius: number;
  bezel: number;
}

export function getDisplacementMapUrl({
  width,
  height,
  radius,
  bezel,
}: DisplacementMapParams): string {
  if (typeof document === "undefined") return "";

  // Quantize to compact GPU-friendly dimensions (feImage smoothly bilinear-scales to element)
  const scaleDown = Math.max(1, Math.max(width, height) / 160);
  const w = Math.max(24, Math.min(160, Math.round(width / scaleDown / 8) * 8));
  const h = Math.max(24, Math.min(160, Math.round(height / scaleDown / 8) * 8));
  const r = clamp(Math.round((radius / scaleDown) / 2) * 2, 2, Math.min(w, h) / 2);
  const b = clamp(Math.round((bezel / scaleDown) / 2) * 2, 4, Math.min(w, h) * 0.48);

  const key = `${w}x${h}_r${r}_b${b}`;
  const cached = mapCache.get(key);
  if (cached) return cached;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const imageData = ctx.createImageData(w, h);
  const data = imageData.data;

  const hw = w / 2;
  const hh = h / 2;
  const eps = 1.0;

  for (let y = 0; y < h; y++) {
    const py = y - hh + 0.5;
    for (let x = 0; x < w; x++) {
      const px = x - hw + 0.5;
      const dist = roundedRectSDF(px, py, hw, hh, r);
      const idx = (y * w + x) * 4;

      if (dist > 0 || dist < -b) {
        // Neutral (no displacement)
        data[idx] = 128;
        data[idx + 1] = 128;
        data[idx + 2] = 128;
        data[idx + 3] = 255;
        continue;
      }

      // Numerical gradient of SDF pointing outward
      const gx =
        roundedRectSDF(px + eps, py, hw, hh, r) -
        roundedRectSDF(px - eps, py, hw, hh, r);
      const gy =
        roundedRectSDF(px, py + eps, hw, hh, r) -
        roundedRectSDF(px, py - eps, hw, hh, r);
      const len = Math.hypot(gx, gy) || 1;
      const nx = gx / len;
      const ny = gy / len;

      // Normalized depth into bezel (0 at edge, 1 at inner flat)
      const t = -dist / b;
      const strength = bezelProfile(t);

      // Inward normal for convex magnifying lens refraction
      const dx = -nx * strength;
      const dy = -ny * strength;

      data[idx] = clamp(Math.round(128 + dx * 127), 0, 255);
      data[idx + 1] = clamp(Math.round(128 + dy * 127), 0, 255);
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(imageData, 0, 0);
  const url = canvas.toDataURL("image/png");

  if (mapCache.size >= MAX_CACHE_SIZE) {
    const oldestKey = mapCache.keys().next().value;
    if (oldestKey) mapCache.delete(oldestKey);
  }
  mapCache.set(key, url);
  return url;
}
