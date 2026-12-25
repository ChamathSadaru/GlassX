"use client";

import React from "react";

export type BackdropId = "alpine" | "aurora" | "sunset" | "ocean" | "noir";

export const BACKDROP_OPTIONS: { id: BackdropId; label: string; swatch: string }[] = [
  { id: "alpine", label: "Alpine", swatch: "linear-gradient(135deg, #60a5fa, #e2e8f0, #166534)" },
  { id: "aurora", label: "Aurora", swatch: "linear-gradient(135deg, #3b82f6, #ec4899, #f59e0b)" },
  { id: "sunset", label: "Sunset", swatch: "linear-gradient(135deg, #ff512f, #dd2476, #311042)" },
  { id: "ocean", label: "Ocean", swatch: "linear-gradient(135deg, #06b6d4, #2563eb, #0f172a)" },
  { id: "noir", label: "Noir", swatch: "linear-gradient(135deg, #334155, #0f172a, #7c3aed)" },
];

const BACKDROP_STYLES: Record<BackdropId, React.CSSProperties> = {
  alpine: {
    backgroundImage: "url('/wallpapers/alpine-peaks.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  },
  aurora: {
    background:
      "radial-gradient(circle at 18% 22%, #60a5fa 0%, transparent 45%), radial-gradient(circle at 82% 18%, #f472b6 0%, transparent 42%), radial-gradient(circle at 72% 78%, #fbbf24 0%, transparent 45%), radial-gradient(circle at 24% 80%, #34d399 0%, transparent 48%), linear-gradient(135deg, #1e1b4b 0%, #312e81 45%, #0f172a 100%)",
  },
  sunset: {
    background:
      "radial-gradient(circle at 22% 28%, #fb923c 0%, transparent 46%), radial-gradient(circle at 78% 24%, #f43f5e 0%, transparent 44%), radial-gradient(circle at 60% 82%, #c084fc 0%, transparent 50%), linear-gradient(135deg, #431407 0%, #831843 52%, #1e1b4b 100%)",
  },
  ocean: {
    background:
      "radial-gradient(circle at 20% 24%, #22d3ee 0%, transparent 44%), radial-gradient(circle at 80% 30%, #3b82f6 0%, transparent 46%), radial-gradient(circle at 50% 85%, #14b8a6 0%, transparent 48%), linear-gradient(135deg, #082f49 0%, #0f172a 58%, #1e3a8a 100%)",
  },
  noir: {
    background:
      "radial-gradient(circle at 25% 20%, rgba(167,139,250,0.65) 0%, transparent 42%), radial-gradient(circle at 80% 70%, rgba(56,189,248,0.45) 0%, transparent 44%), radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08) 0%, transparent 35%), linear-gradient(135deg, #020617 0%, #0f172a 50%, #1e1b4b 100%)",
  },
};

export function ShowcaseBackdrop({ id }: { id: BackdropId }) {
  const isPhoto = id === "alpine";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-all duration-700"
      style={BACKDROP_STYLES[id]}
    >
      {isPhoto ? (
        /* Light cinematic vignette so hero typography & glass rims stay crisp */
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,23,42,0.34) 0%, rgba(15,23,42,0.14) 45%, rgba(15,23,42,0.38) 100%)",
          }}
        />
      ) : (
        <>
          {/* Crisp ambient shapes give the Liquid Glass bezel real edges to bend */}
          <div
            className="gx-orb-a absolute -left-24 top-12 h-[420px] w-[420px] rounded-full opacity-55 blur-xl"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.42), rgba(255,255,255,0.04))",
            }}
          />
          <div
            className="gx-orb-b absolute -right-20 top-1/3 h-[380px] w-[380px] rounded-full opacity-45 blur-lg"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.34), rgba(255,255,255,0.02))",
            }}
          />
          {/* Crisp diagonal glass ribbons behind UI for unmistakable refraction */}
          <div
            className="absolute left-[10%] top-[18%] h-28 w-[64vw] -rotate-12 rounded-full opacity-25"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0) 100%)",
            }}
          />
          <div
            className="absolute left-[22%] top-[56%] h-20 w-[72vw] rotate-[10deg] rounded-full opacity-20"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.75) 50%, rgba(255,255,255,0) 100%)",
            }}
          />
          {/* Subtle architectural grid lines */}
          <div
            className="absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />
        </>
      )}
    </div>
  );
}
