import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUMAPACK — 3D Product Studio & Detail Page Design",
  description:
    "Independent 3D product rendering and detail-page studio for skincare, supplement, and beverage brands. Amazon A+, Shopify, and Korean 상세페이지.",
  openGraph: {
    title: "LUMAPACK — 3D Product Studio & Detail Page Design",
    description:
      "Photorealistic 3D product renders, 360° turnarounds, and conversion-focused product detail pages (EN & KR).",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-paper text-ink selection:bg-ink selection:text-paper">
        {children}
      </body>
    </html>
  );
}
