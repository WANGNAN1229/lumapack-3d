"use client";

import { useEffect, useState } from "react";
import Interactive3DStage from "@/components/Interactive3DStage";
import PortfolioGallery from "@/components/PortfolioGallery";
import BriefForm from "@/components/BriefForm";
import { COPY, Lang } from "@/lib/i18n";

export default function StudioHome() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("lang");
    if (q === "ko" || q === "kr") {
      setLang("ko");
      document.documentElement.lang = "ko";
    } else if (q === "en") {
      setLang("en");
      document.documentElement.lang = "en";
    }
  }, []);

  const switchLang = (next: Lang) => {
    setLang(next);
    document.documentElement.lang = next;
    const url = new URL(window.location.href);
    if (next === "ko") {
      url.searchParams.set("lang", "ko");
    } else {
      url.searchParams.delete("lang");
    }
    window.history.replaceState({}, "", url.toString());
  };

  const t = COPY[lang];
  const isKo = lang === "ko";

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Minimal Editorial Header */}
      <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <a
            href="#"
            className="text-xs font-semibold uppercase tracking-[0.26em] text-ink"
          >
            LumaPack Studio
          </a>

          <nav
            className={`hidden items-center gap-8 text-xs text-muted md:flex ${
              isKo ? "tracking-[0.02em]" : "uppercase tracking-[0.14em]"
            }`}
          >
            <a href="#work" className="transition hover:text-ink">
              {t.nav.work}
            </a>
            <a href="#detail-pages" className="transition hover:text-ink">
              {t.nav.detailPages}
            </a>
            <a href="#process" className="transition hover:text-ink">
              {t.nav.process}
            </a>
            <a href="#inquire" className="transition hover:text-ink">
              {t.nav.inquire}
            </a>
          </nav>

          <div className="flex items-center gap-4">
            {/* Quiet architectural EN / KR toggle */}
            <div
              className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em]"
              role="group"
              aria-label="Language switch"
            >
              <button
                type="button"
                onClick={() => switchLang("en")}
                className={`border-b pb-0.5 transition ${
                  lang === "en"
                    ? "border-ink font-medium text-ink"
                    : "border-transparent text-muted hover:text-ink"
                }`}
              >
                EN
              </button>
              <span className="text-line">/</span>
              <button
                type="button"
                onClick={() => switchLang("ko")}
                className={`border-b pb-0.5 transition ${
                  lang === "ko"
                    ? "border-ink font-medium text-ink"
                    : "border-transparent text-muted hover:text-ink"
                }`}
              >
                KR
              </button>
            </div>

            <a
              href="#inquire"
              className={`border border-ink px-4 py-1.5 text-[11px] text-ink transition hover:bg-ink hover:text-paper ${
                isKo ? "tracking-[0.04em]" : "uppercase tracking-[0.16em]"
              }`}
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Gallery-First Hero */}
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-14 lg:pb-28 lg:pt-20">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:pt-6">
              <p
                className={`text-[11px] text-muted ${
                  isKo ? "tracking-[0.06em]" : "uppercase tracking-[0.18em]"
                }`}
              >
                {t.hero.eyebrow}
              </p>

              <h1
                className={`mt-5 font-serif font-normal tracking-tight text-ink ${
                  isKo
                    ? "text-3xl leading-[1.3] sm:text-[40px] break-keep"
                    : "text-4xl leading-[1.12] sm:text-[46px]"
                }`}
              >
                {t.hero.title}
              </h1>

              <p
                className={`mt-6 text-sm leading-relaxed text-muted sm:text-[15px] ${
                  isKo ? "break-keep leading-[1.8]" : ""
                }`}
              >
                {t.hero.body}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href="#inquire"
                  className={`bg-ink px-6 py-3.5 text-xs text-paper transition hover:bg-ink/85 ${
                    isKo
                      ? "font-medium tracking-[0.04em]"
                      : "uppercase tracking-[0.16em]"
                  }`}
                >
                  {t.hero.ctaPrimary}
                </a>
                <a
                  href="#work"
                  className={`border-b border-ink pb-0.5 text-xs text-ink transition hover:opacity-65 ${
                    isKo ? "tracking-[0.04em]" : "uppercase tracking-[0.16em]"
                  }`}
                >
                  {t.hero.ctaSecondary}
                </a>
              </div>

              <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-line pt-6 text-xs">
                {t.hero.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt
                      className={`text-muted ${
                        isKo ? "" : "uppercase tracking-[0.12em]"
                      }`}
                    >
                      {fact.label}
                    </dt>
                    <dd className="mt-1 font-serif text-lg text-ink">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-7">
              <Interactive3DStage lang={lang} />
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="border-t border-line py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p
                  className={`text-[11px] text-muted ${
                    isKo ? "tracking-[0.06em]" : "uppercase tracking-[0.18em]"
                  }`}
                >
                  {t.work.eyebrow}
                </p>
                <h2
                  className={`mt-2 font-serif text-3xl font-normal text-ink sm:text-4xl ${
                    isKo ? "break-keep" : ""
                  }`}
                >
                  {t.work.title}
                </h2>
              </div>
              <p
                className={`max-w-md text-sm leading-relaxed text-muted ${
                  isKo ? "break-keep" : ""
                }`}
              >
                {t.work.body}
              </p>
            </div>

            <PortfolioGallery lang={lang} />
          </div>
        </section>

        {/* Product Detail Pages */}
        <section
          id="detail-pages"
          className="border-t border-line bg-stone/45 py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p
                  className={`text-[11px] text-muted ${
                    isKo ? "tracking-[0.06em]" : "uppercase tracking-[0.18em]"
                  }`}
                >
                  {t.detailPages.eyebrow}
                </p>
                <h2
                  className={`mt-2 font-serif text-3xl font-normal leading-tight text-ink sm:text-4xl ${
                    isKo ? "break-keep leading-[1.35]" : ""
                  }`}
                >
                  {t.detailPages.title}
                </h2>
                <p
                  className={`mt-5 text-sm leading-relaxed text-muted ${
                    isKo ? "break-keep leading-[1.8]" : ""
                  }`}
                >
                  {t.detailPages.body1}
                </p>
                <p
                  className={`mt-4 text-sm leading-relaxed text-ink/85 ${
                    isKo ? "break-keep leading-[1.8]" : ""
                  }`}
                >
                  {t.detailPages.body2}
                </p>

                <div className="mt-8">
                  <a
                    href="#inquire"
                    className={`border-b border-ink pb-0.5 text-xs text-ink transition hover:opacity-65 ${
                      isKo ? "tracking-[0.04em]" : "uppercase tracking-[0.16em]"
                    }`}
                  >
                    {t.detailPages.cta}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="border-t border-line">
                  {t.detailPages.rows.map((row) => (
                    <div
                      key={row.num}
                      className="grid gap-2 border-b border-line py-5 sm:grid-cols-12 sm:gap-4"
                    >
                      <div className="text-xs text-muted sm:col-span-1">
                        {row.num}
                      </div>
                      <div className="sm:col-span-4">
                        <div className="text-sm font-medium text-ink">
                          {row.title}
                        </div>
                        <div className="mt-0.5 text-xs text-muted">
                          {row.sub}
                        </div>
                      </div>
                      <div
                        className={`text-sm leading-relaxed text-muted sm:col-span-7 ${
                          isKo ? "break-keep" : ""
                        }`}
                      >
                        {row.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process & Free Beta */}
        <section id="process" className="border-t border-line py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p
                  className={`text-[11px] text-muted ${
                    isKo ? "tracking-[0.06em]" : "uppercase tracking-[0.18em]"
                  }`}
                >
                  {t.process.eyebrow}
                </p>
                <h2
                  className={`mt-2 font-serif text-3xl font-normal text-ink ${
                    isKo ? "break-keep leading-[1.35]" : ""
                  }`}
                >
                  {t.process.title}
                </h2>
              </div>

              <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
                {t.process.steps.map((s) => (
                  <div key={s.num}>
                    <div className="text-xs text-muted">{s.num}</div>
                    <h3 className="mt-2 font-serif text-lg text-ink">
                      {s.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed text-muted ${
                        isKo ? "break-keep" : ""
                      }`}
                    >
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 border border-line bg-stone/40 p-8 sm:p-10">
              <div className="grid items-start gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p
                    className={`text-[11px] text-muted ${
                      isKo ? "tracking-[0.06em]" : "uppercase tracking-[0.18em]"
                    }`}
                  >
                    {t.process.betaEyebrow}
                  </p>
                  <h3
                    className={`mt-2 font-serif text-2xl font-normal text-ink ${
                      isKo ? "break-keep leading-[1.4]" : ""
                    }`}
                  >
                    {t.process.betaTitle}
                  </h3>
                </div>
                <div
                  className={`space-y-3 text-sm leading-relaxed text-muted lg:col-span-7 ${
                    isKo ? "break-keep leading-[1.8]" : ""
                  }`}
                >
                  <p>
                    {t.process.betaP1Lead}
                    <strong className="font-medium text-ink">
                      {t.process.betaP1Strong}
                    </strong>
                    {t.process.betaP1Tail}
                  </p>
                  <p>{t.process.betaP2}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Studio Inquiry Form */}
        <section id="inquire" className="border-t border-line py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p
                  className={`text-[11px] text-muted ${
                    isKo ? "tracking-[0.06em]" : "uppercase tracking-[0.18em]"
                  }`}
                >
                  {t.inquire.eyebrow}
                </p>
                <h2
                  className={`mt-2 font-serif text-3xl font-normal text-ink ${
                    isKo ? "break-keep leading-[1.35]" : ""
                  }`}
                >
                  {t.inquire.title}
                </h2>
                <p
                  className={`mt-4 text-sm leading-relaxed text-muted ${
                    isKo ? "break-keep leading-[1.8]" : ""
                  }`}
                >
                  {t.inquire.body1}
                </p>
                <p
                  className={`mt-4 text-xs text-muted ${
                    isKo ? "break-keep" : ""
                  }`}
                >
                  {t.inquire.body2}
                </p>
              </div>

              <div className="lg:col-span-8">
                <BriefForm lang={lang} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 text-xs text-muted sm:flex-row sm:items-center">
          <span className="uppercase tracking-[0.2em] text-ink">
            LumaPack Studio
          </span>
          <span>{t.footer.desc}</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
