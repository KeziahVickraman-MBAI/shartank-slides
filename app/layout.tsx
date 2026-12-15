import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import "./deck.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Synthetic Shark Tank · MGMT6114 Creative Idea Generation with AI",
  description:
    "Synthetic Shark Tank: how we went from a whiteboard full of concepts to a platform that helps a seller get past the obvious idea. MGMT6114 group project deck.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#142536",
};

const FONTS = [
  "fraunces-latin-600-normal",
  "fraunces-latin-800-normal",
  "fraunces-latin-600-italic",
  "figtree-latin-400-normal",
  "figtree-latin-600-normal",
  "figtree-latin-800-normal",
  "caveat-latin-700-normal",
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  for (const f of FONTS) preload(`/fonts/${f}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "" });
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
