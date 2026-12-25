import type { Metadata } from "next";
import "./globals.css";
import { GlassXProvider } from "@/lib/glassx";
import { GlassPageScrollbar } from "@/components/glassx";

export const metadata: Metadata = {
  title: "GlassX — Liquid Glass UI for React & Next.js",
  description:
    "Smooth Liquid Glass UI components with real SVG refraction, spring physics, and adaptive browser fallbacks.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-dvh antialiased">
        <GlassXProvider defaultMaterial="ios-clear">
          {children}
          <GlassPageScrollbar />
        </GlassXProvider>
      </body>
    </html>
  );
}
