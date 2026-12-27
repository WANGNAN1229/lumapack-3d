"use client";

import { useState } from "react";
import { COPY, Lang } from "@/lib/i18n";

const ASSETS: Record<
  string,
  { heroImg: string; detailImg: string; whiteImg: string; videoUrl?: string }
> = {
  aura: {
    heroImg: "/assets/renders/aura_serum_hero.png",
    detailImg: "/assets/renders/aura_serum_detail.png",
    whiteImg: "/assets/renders/aura_serum_amazon_white.png",
    videoUrl: "/assets/videos/aura_serum_360.mp4",
  },
  kinetic: {
    heroImg: "/assets/renders/kinetic_nootropic_hero.png",
    detailImg: "/assets/renders/kinetic_nootropic_detail.png",
    whiteImg: "/assets/renders/kinetic_nootropic_amazon_white.png",
  },
  solis: {
    heroImg: "/assets/renders/solis_yuzu_can_hero.png",
    detailImg: "/assets/renders/solis_yuzu_can_detail.png",
    whiteImg: "/assets/renders/solis_yuzu_can_amazon_white.png",
  },
};

type ShotMode = "hero" | "white" | "detail" | "video";

export default function PortfolioGallery({ lang }: { lang: Lang }) {
  const t = COPY[lang].work;
  const [shots, setShots] = useState<Record<string, ShotMode>>({
    aura: "hero",
    kinetic: "hero",
    solis: "hero",
  });

  const setShot = (id: string, mode: ShotMode) =>
    setShots((prev) => ({ ...prev, [id]: mode }));

  return (
    <div className="grid gap-10 lg:grid-cols-3">
      {t.cases.map((item) => {
        const media = ASSETS[item.id];
        const active = shots[item.id] || "hero";
        return (
          <article key={item.id} className="flex flex-col">
            <div className="aspect-square w-full overflow-hidden border border-line bg-stone">
              {active === "video" && media.videoUrl ? (
                <video
                  src={media.videoUrl}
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
                      ? media.whiteImg
                      : active === "detail"
                      ? media.detailImg
                      : media.heroImg
                  }
                  alt={`${item.brand} — ${active}`}
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            <div
              className={`mt-3.5 flex items-center justify-between border-b border-line pb-3 text-[11px] tracking-[0.08em] ${
                lang === "en" ? "uppercase" : ""
              }`}
            >
              <span className="text-muted">{item.index}</span>
              <div className="flex items-center gap-3.5">
                {(
                  [
                    ["hero", t.tabs.hero],
                    ["white", t.tabs.white],
                    ["detail", t.tabs.detail],
                    ...(media.videoUrl ? [["video", t.tabs.video]] : []),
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
