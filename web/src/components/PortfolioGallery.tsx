"use client";

import { useState } from "react";

interface CaseStudy {
  id: string;
  index: string;
  brand: string;
  format: string;
  note: string;
  heroImg: string;
  detailImg: string;
  whiteImg: string;
  videoUrl?: string;
}

const CASES: CaseStudy[] = [
  {
    id: "aura",
    index: "01",
    brand: "Aura Botanicals",
    format: "30mL Frosted Glass Dropper",
    note: "Refractive frosted glass, golden serum fill, fluted brass collar, cotton paper label.",
    heroImg: "/assets/renders/aura_serum_hero.png",
    detailImg: "/assets/renders/aura_serum_detail.png",
    whiteImg: "/assets/renders/aura_serum_amazon_white.png",
    videoUrl: "/assets/videos/aura_serum_360.mp4",
  },
  {
    id: "kinetic",
    index: "02",
    brand: "Kinetic Labs",
    format: "60-Cap Matte HDPE Bottle",
    note: "Micro-grain dark polymer, knurled titanium screw cap, matte clinical wrap.",
    heroImg: "/assets/renders/kinetic_nootropic_hero.png",
    detailImg: "/assets/renders/kinetic_nootropic_detail.png",
    whiteImg: "/assets/renders/kinetic_nootropic_amazon_white.png",
  },
  {
    id: "solis",
    index: "03",
    brand: "Solis Sparkling",
    format: "330mL Sleek Aluminum Can",
    note: "Brushed double-seam lid, sculpted pull tab, chilled condensation droplets.",
    heroImg: "/assets/renders/solis_yuzu_can_hero.png",
    detailImg: "/assets/renders/solis_yuzu_can_detail.png",
    whiteImg: "/assets/renders/solis_yuzu_can_amazon_white.png",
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
    <div className="grid gap-10 lg:grid-cols-3">
      {CASES.map((item) => {
        const active = shots[item.id] || "hero";
        return (
          <article key={item.id} className="flex flex-col">
            {/* Clean un-cluttered image frame */}
            <div className="aspect-square w-full overflow-hidden border border-line bg-stone">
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
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            {/* Subtle editorial view switcher below image (never covers photo) */}
            <div className="mt-3.5 flex items-center justify-between border-b border-line pb-3 text-[11px] uppercase tracking-[0.12em]">
              <span className="text-muted">{item.index}</span>
              <div className="flex items-center gap-3.5">
                {(
                  [
                    ["hero", "Editorial"],
                    ["white", "White"],
                    ["detail", "Macro"],
                    ...(item.videoUrl ? [["video", "360°"]] : []),
                  ] as [ShotMode, string][]
                ).map(([mode, label]) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setShot(item.id, mode)}
                    className={`border-b pb-0.5 transition ${
                      active === mode
                        ? "border-ink font-medium text-ink"
                        : "border-transparent text-muted hover:text-ink"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Minimal gallery caption */}
            <div className="mt-3.5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-lg text-ink">{item.brand}</h3>
                <span className="text-xs text-muted">{item.format}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {item.note}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
