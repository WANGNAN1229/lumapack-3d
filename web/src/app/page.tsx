import Interactive3DStage from "@/components/Interactive3DStage";
import PortfolioGallery from "@/components/PortfolioGallery";
import BriefForm from "@/components/BriefForm";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Minimal Editorial Header */}
      <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="text-xs font-semibold uppercase tracking-[0.26em] text-ink"
          >
            LumaPack Studio
          </a>

          <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.14em] text-muted md:flex">
            <a href="#work" className="transition hover:text-ink">
              Work
            </a>
            <a href="#detail-pages" className="transition hover:text-ink">
              Detail Pages · 상세페이지
            </a>
            <a href="#process" className="transition hover:text-ink">
              Process
            </a>
            <a href="#inquire" className="transition hover:text-ink">
              Inquire
            </a>
          </nav>

          <a
            href="#inquire"
            className="border border-ink px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] text-ink transition hover:bg-ink hover:text-paper"
          >
            Request Test Render
          </a>
        </div>
      </header>

      <main>
        {/* Gallery-First Hero */}
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-14 lg:pb-28 lg:pt-20">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:pt-6">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                3D Packaging Visualization &amp; Detail Pages · EN / KR
              </p>

              <h1 className="mt-5 font-serif text-4xl font-normal leading-[1.12] tracking-tight text-ink sm:text-[46px]">
                Product visuals and detail pages, crafted in 3D.
              </h1>

              <p className="mt-6 text-sm leading-relaxed text-muted sm:text-[15px]">
                Send a flat label file. We model your bottle, jar, or can to
                exact millimeters and deliver ray-traced studio stills,
                pure-white packshots, 360° turnarounds, and full product detail
                pages for Shopify, Amazon A+, Coupang, and Naver SmartStore.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href="#inquire"
                  className="bg-ink px-6 py-3.5 text-xs uppercase tracking-[0.16em] text-paper transition hover:bg-ink/85"
                >
                  Book a Free Test Shot
                </a>
                <a
                  href="#work"
                  className="border-b border-ink pb-0.5 text-xs uppercase tracking-[0.16em] text-ink transition hover:opacity-65"
                >
                  View Selected Work
                </a>
              </div>

              {/* Quiet Studio Facts */}
              <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-line pt-6 text-xs">
                <div>
                  <dt className="uppercase tracking-[0.12em] text-muted">
                    Turnaround
                  </dt>
                  <dd className="mt-1 font-serif text-lg text-ink">48 Hours</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.12em] text-muted">
                    Early Access
                  </dt>
                  <dd className="mt-1 font-serif text-lg text-ink">
                    Free Beta
                  </dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.12em] text-muted">
                    Formats
                  </dt>
                  <dd className="mt-1 font-serif text-lg text-ink">
                    4K · GIF · GLB
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <Interactive3DStage />
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="border-t border-line py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                  Selected Work
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal text-ink sm:text-4xl">
                  From a single flat label.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                Every still, white-background packshot, macro frame, and 360°
                turntable below is ray-traced directly from 2D packaging art —
                no physical sample shipping required.
              </p>
            </div>

            <PortfolioGallery />
          </div>
        </section>

        {/* Product Detail Pages (EN + Korean 상세페이지) */}
        <section
          id="detail-pages"
          className="border-t border-line bg-stone/45 py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                  Detail Pages · 상세페이지 제작
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal leading-tight text-ink sm:text-4xl">
                  Beyond standalone renders: full product detail pages.
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-muted">
                  Most e-commerce conversions happen inside the scroll. We pair
                  our 3D stills and 360° GIFs with structured typography and
                  deliver upload-ready vertical slices tailored to your channel.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink/85">
                  쿠팡 · 네이버 스마트스토어 · 와디즈 규격(860px)에 맞춘{" "}
                  <span className="underline decoration-line underline-offset-4">
                    한국어 3D 상세페이지
                  </span>
                  와 영문 Amazon A+ / Shopify 상세 섹션을 모두 제작합니다.
                </p>

                <div className="mt-8">
                  <a
                    href="#inquire"
                    className="border-b border-ink pb-0.5 text-xs uppercase tracking-[0.16em] text-ink transition hover:opacity-65"
                  >
                    Ask for a sample hero section →
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="border-t border-line">
                  {[
                    {
                      num: "01",
                      title: "Opening 3D Hero",
                      kr: "메인 히어로 섹션",
                      desc: "Ray-traced product hero, calm typographic hierarchy, and primary value proposition.",
                    },
                    {
                      num: "02",
                      title: "Material & Texture Macro",
                      kr: "소재·제형 클로즈업",
                      desc: "Close-up glass refraction, brushed metal caps, or condensation detail that reads unmistakably tactile on mobile.",
                    },
                    {
                      num: "03",
                      title: "360° Motion Strip",
                      kr: "360° 회전 GIF 섹션",
                      desc: "Lightweight looping GIF embedded directly in the page so shoppers inspect every side of the bottle or can.",
                    },
                    {
                      num: "04",
                      title: "Formula & Spec Architecture",
                      kr: "성분·스펙·비교표",
                      desc: "Clear ingredient breakdown, dosage/volume specs, and routine steps formatted for fast mobile reading.",
                    },
                    {
                      num: "05",
                      title: "Channel-Ready Delivery",
                      kr: "플랫폼 규격 맞춤 납품",
                      desc: "860px sliced PNG/JPGs for Coupang, SmartStore & Wadiz, plus 970px/1464px Amazon A+ and Shopify web assets.",
                    },
                  ].map((row) => (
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
                          {row.kr}
                        </div>
                      </div>
                      <div className="text-sm leading-relaxed text-muted sm:col-span-7">
                        {row.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process & Early Access Availability */}
        <section id="process" className="border-t border-line py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                  How We Work
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal text-ink">
                  Three quiet steps.
                </h2>
              </div>

              <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
                <div>
                  <div className="text-xs text-muted">01</div>
                  <h3 className="mt-2 font-serif text-lg text-ink">
                    Share your label
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Send your flat PNG, PDF, or AI artwork along with container
                    dimensions or a quick reference photo.
                  </p>
                </div>
                <div>
                  <div className="text-xs text-muted">02</div>
                  <h3 className="mt-2 font-serif text-lg text-ink">
                    Review lighting &amp; angle
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    We send a lighting proof and interactive 3D preview within
                    24 hours so you can dial in finish and framing.
                  </p>
                </div>
                <div>
                  <div className="text-xs text-muted">03</div>
                  <h3 className="mt-2 font-serif text-lg text-ink">
                    Receive final assets
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Download 4K stills, white packshots, 360° MP4/GIFs, .GLB
                    files, or sliced detail pages ready to publish.
                  </p>
                </div>
              </div>
            </div>

            {/* Quiet Studio Beta Notice (replaces SaaS pricing cards) */}
            <div className="mt-16 border border-line bg-stone/40 p-8 sm:p-10">
              <div className="grid items-start gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                    Current Availability · Free Beta
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-normal text-ink">
                    5 complimentary founding spots open.
                  </h3>
                </div>
                <div className="space-y-3 text-sm leading-relaxed text-muted lg:col-span-7">
                  <p>
                    While we expand our 2026 packaging portfolio, we are
                    producing{" "}
                    <strong className="font-medium text-ink">
                      complimentary test renders ($0, full commercial rights)
                    </strong>{" "}
                    for 5 skincare, supplement, or beverage brands — either 1
                    editorial hero + white packshot, or a 3D detail-page hero
                    module (English or Korean).
                  </p>
                  <p>
                    No subscription, no credit card, and no obligation. If you
                    like the result and want your full catalog or complete
                    상세페이지 built, we quote simply per SKU.
                  </p>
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
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                  Inquire
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal text-ink">
                  Start with a free test render.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Tell us about your bottle, jar, or can — or drop a link to
                  your current store page. English and Korean inquiries are both
                  welcome.
                </p>
                <p className="mt-4 text-xs text-muted">
                  제품 라벨이나 현재 판매 링크만 남겨주시면 24시간 내에 답변 및
                  무료 테스트 시안 일정을 안내해 드립니다.
                </p>
              </div>

              <div className="lg:col-span-8">
                <BriefForm />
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
          <span>
            3D Packaging Visualization · Amazon A+ · Shopify · 상세페이지
          </span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
