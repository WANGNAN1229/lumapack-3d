import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-kr",
  display: "swap",
});

const notoSerifKr = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif-kr",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LUMAPACK STUDIO — 3D Product Visuals & Detail Pages · 상세페이지",
  description:
    "Independent 3D product rendering and detail-page studio for skincare, supplement, and beverage brands. Amazon A+, Shopify, Coupang & Naver SmartStore 상세페이지.",
  openGraph: {
    title: "LUMAPACK STUDIO — 3D Product Visuals & Detail Pages",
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
    <html
      lang="en"
      className={`${notoSansKr.variable} ${notoSerifKr.variable}`}
    >
      <body className="min-h-screen bg-paper font-sans text-ink selection:bg-ink selection:text-paper">
        {children}
      </body>
    </html>
  );
}
