import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LumaPack 3D — Photorealistic 3D Product Visuals for Shopify & Amazon Brands",
  description:
    "4K ray-traced 3D product renders, pure-white Amazon FBA packshots, 360° turntable videos, and interactive Shopify GLB models delivered in 48 hours.",
  openGraph: {
    title: "LumaPack 3D — Studio-Grade 3D Product Visuals in 48 Hours",
    description:
      "Turn flat 2D labels into 4K studio renders, 360° videos, and interactive Shopify 3D embeds. Built for DTC skincare, supplement, and beverage brands.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-obsidian text-ivory selection:bg-champagne/30 selection:text-ivory">
        {children}
      </body>
    </html>
  );
}
