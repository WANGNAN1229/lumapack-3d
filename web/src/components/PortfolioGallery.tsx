"use client";

import { useState } from "react";
import { Play, Layers, Sparkles } from "lucide-react";

interface CaseStudy {
  id: string;
  brand: string;
  category: string;
  tagline: string;
  heroImg: string;
  detailImg: string;
  whiteImg: string;
  videoUrl?: string;
  specs: string[];
}

const CASES: CaseStudy[] = [
  {
    id: "aura",
    brand: "Aura Botanicals",
    category: "Luxury Skincare · 30mL Frosted Glass",
    tagline: "Refractive frosted glass, golden serum meniscus, fluted champagne-gold collar.",
    heroImg: "/assets/renders/aura_serum_hero.png",
    detailImg: "/assets/renders/aura_serum_detail.png",
    whiteImg: "/assets/renders/aura_serum_amazon_white.png",
    videoUrl: "/assets/videos/aura_serum_360.mp4",
    specs: ["4K Cycles OptiX", "Amazon White Included", "360° MP4 + .GLB"],
  },
  {
    id: "kinetic",
    brand: "Kinetic Labs",
    category: "Clinical Supplements · 60-Cap Obsidian Jar",
    tagline: "Micro-grain matte HDPE, knurled brushed titanium screw cap, Swiss-grid label.",
    heroImg: "/assets/renders/kinetic_nootropic_hero.png",
    detailImg: "/assets/renders/kinetic_nootropic_detail.png",
    whiteImg: "/assets/renders/kinetic_nootropic_amazon_white.png",
    specs: ["4K Cycles OptiX", "Multi-SKU Ready", "Zero-Glare Label"],
  },
  {
    id: "solis",
    brand: "Solis Sparkling",
    category: "Craft Beverage · 330mL Sleek Aluminum Can",
    tagline: "Authentic double-seam lid, sculpted pull tab, chilled condensation droplets.",
    heroImg: "/assets/renders/solis_yuzu_can_hero.png",
    detailImg: "/assets/renders/solis_yuzu_can_detail.png",
    whiteImg: "/assets/renders/solis_yuzu_can_amazon_white.png",
    specs: ["4K Cycles OptiX", "Condensation FX", "Metallic Print Sheen"],
  },
];

type ShotMode = "hero" | "white" | "detail" | "video";

export default function PortfolioGallery() {
  const [shots, setShots] = useState<Record<string, ShotMode>>({
    aura: "hero",
    kinetic: "hero",
    solis: "hero",
  });

  const setShot = (id: string, mode: ShotMode) =>
    setShots((prev) => ({ ...prev, [id]: mode }));

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {CASES.map((item) => {
        const active = shots[item.id] || "hero";
        return (
          <div
            key={item.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface transition hover:border-champagne/40"
          >
            {/* Visual Frame */}
            <div className="relative aspect-square w-full overflow-hidden bg-black">
              {active === "video" && item.videoUrl ? (
                <video
                  src={item.videoUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={
                    active === "white"
                      ? item.whiteImg
                      : active === "detail"
                      ? item.detailImg
                      : item.heroImg
                  }
                  alt={`${item.brand} — ${active}`}
                  className="h-full w-full object-cover transition duration-500"
                />
              )}

              {/* Shot Switcher Overlay */}
              <div className="absolute bottom-3 left-2.5 right-2.5 flex items-center justify-center gap-1 rounded-xl border border-white/15 bg-obsidian/85 p-1 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setShot(item.id, "hero")}
                  className={`flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-1 text-[10px] font-medium transition ${
                    active === "hero"
                      ? "bg-champagne text-obsidian"
                      : "text-white/75 hover:bg-white/10"
                  }`}
                >
                  <Sparkles className="h-3 w-3" /> Hero
                </button>
                <button
                  type="button"
                  onClick={() => setShot(item.id, "white")}
                  className={`flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-1 text-[10px] font-medium transition ${
                    active === "white"
                      ? "bg-champagne text-obsidian"
                      : "text-white/75 hover:bg-white/10"
                  }`}
                >
                  <Layers className="h-3 w-3" /> White BG
                </button>
                <button
                  type="button"
                  onClick={() => setShot(item.id, "detail")}
                  className={`whitespace-nowrap rounded-lg px-2 py-1 text-[10px] font-medium transition ${
                    active === "detail"
                      ? "bg-champagne text-obsidian"
                      : "text-white/75 hover:bg-white/10"
                  }`}
                >
                  Macro
                </button>
                {item.videoUrl && (
                  <button
                    type="button"
                    onClick={() => setShot(item.id, "video")}
                    className={`flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-1 text-[10px] font-medium transition ${
                      active === "video"
                        ? "bg-champagne text-obsidian"
                        : "text-white/75 hover:bg-white/10"
                    }`}
                  >
                    <Play className="h-3 w-3" /> 360°
                  </button>
                )}
              </div>
            </div>

            {/* Card Copy */}
            <div className="flex flex-1 flex-col p-6">
              <div className="text-xs font-medium uppercase tracking-widest text-champagne">
                {item.category}
              </div>
              <h3 className="mt-1.5 font-serif text-xl font-semibold text-ivory">
                {item.brand}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {item.tagline}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                {item.specs.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-white/70"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
