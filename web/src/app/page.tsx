import {
  ArrowRight,
  Check,
  Clock,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Video,
} from "lucide-react";
import Interactive3DStage from "@/components/Interactive3DStage";
import PortfolioGallery from "@/components/PortfolioGallery";
import BriefForm from "@/components/BriefForm";

const PRICING = [
  {
    name: "Free Test Shot",
    price: "$0",
    originalPrice: "$149",
    cadence: "free in beta · no card needed",
    description: "Test our 3D realism on your actual label with zero risk or commitment.",
    featured: false,
    features: [
      "1× 4K Ray-Traced Editorial Hero Render",
      "1× Pure-White Amazon FBA Packshot",
      "Matched to Your Container & Label PNG",
      "Commercial Usage Rights Included",
      "24–48 Hour Turnaround",
    ],
  },
  {
    name: "Founder Beta Pack",
    price: "$0",
    originalPrice: "$349",
    cadence: "first 5 brands · in exchange for feedback",
    description: "Full launch asset kit completely free while we build our founding case studies.",
    featured: true,
    features: [
      "3× 4K Editorial, White-BG & Macro Renders",
      "10-Second 360° HD Turntable Video (MP4)",
      "Interactive Shopify .GLB 3D Product Embed",
      "Custom Lighting & Material Matching",
      "Priority 48-Hour Delivery",
    ],
  },
  {
    name: "Multi-SKU Catalog",
    price: "Custom",
    originalPrice: "",
    cadence: "for 5+ SKUs or custom CAD",
    description: "Need an entire product line or bespoke container geometry modeled from scratch?",
    featured: false,
    features: [
      "Full Flavor / Colorway Catalog Rendering",
      "Custom CAD Bottle, Jar or Rigid Box Modeling",
      "360° Product Reels for Meta & TikTok Ads",
      "Packed Blender Studio Source Files",
      "Dedicated Turnaround SLA",
    ],
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-obsidian/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-champagne font-serif text-sm font-bold text-obsidian">
              L3
            </span>
            <span className="text-base font-semibold tracking-tight text-ivory">
              LumaPack <span className="text-champagne">3D</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#portfolio" className="transition hover:text-ivory">
              4K Portfolio
            </a>
            <a href="#workflow" className="transition hover:text-ivory">
              How It Works
            </a>
            <a href="#pricing" className="transition hover:text-ivory">
              Free Beta
            </a>
          </nav>

          <a
            href="#brief"
            className="inline-flex items-center gap-1.5 rounded-full bg-champagne px-4 py-2 text-xs font-semibold text-obsidian transition hover:bg-champagne/90"
          >
            Claim Free Render <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(223,192,136,0.12),transparent_55%)]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-champagne/30 bg-champagne/10 px-3.5 py-1 text-xs font-medium text-champagne">
                <Sparkles className="h-3.5 w-3.5" />
                Free Early Access · Open for Shopify &amp; Amazon Brands
              </div>

              <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-ivory sm:text-5xl">
                Photorealistic 3D Product Visuals —{" "}
                <span className="text-champagne">Free</span> in Early Access.
              </h1>

              <p className="mt-5 text-base leading-relaxed text-white/70">
                Send us your flat 2D label artwork. We deliver 4K ray-traced
                editorial hero shots, pure-white Amazon packshots, 360°
                turntable videos, and interactive Shopify 3D embeds in 48 hours
                — completely free for our founding beta brands.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#brief"
                  className="inline-flex items-center gap-2 rounded-xl bg-champagne px-6 py-3.5 text-sm font-semibold text-obsidian transition hover:bg-champagne/90"
                >
                  Claim Your Free 3D Render <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-ivory transition hover:bg-white/10"
                >
                  Inspect 4K Renders
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div>
                  <div className="font-serif text-2xl font-semibold text-champagne">
                    $0
                  </div>
                  <div className="mt-0.5 text-xs text-white/55">
                    During Early Access
                  </div>
                </div>
                <div>
                  <div className="font-serif text-2xl font-semibold text-champagne">
                    48h
                  </div>
                  <div className="mt-0.5 text-xs text-white/55">
                    Avg. delivery time
                  </div>
                </div>
                <div>
                  <div className="font-serif text-2xl font-semibold text-champagne">
                    4K + 360°
                  </div>
                  <div className="mt-0.5 text-xs text-white/55">
                    PNG, MP4 &amp; .GLB
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Interactive3DStage />
            </div>
          </div>
        </section>

        {/* Value Comparison Strip */}
        <section className="border-b border-white/10 bg-surface/50">
          <div className="mx-auto grid max-w-7xl gap-6 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Clock,
                title: "Zero Shipping Delays",
                desc: "Launch pre-orders and Kickstarter campaigns before your factory samples even arrive.",
              },
              {
                icon: Layers,
                title: "Instant SKU Scaling",
                desc: "Launching 8 new flavors or updating an ingredient line? Swap the label PNG and re-render in minutes.",
              },
              {
                icon: Cpu,
                title: "Ray-Traced Realism",
                desc: "Physical glass refraction, liquid meniscus, brushed metal, and micro-condensation droplets.",
              },
              {
                icon: Video,
                title: "Ready for Every Channel",
                desc: "Amazon white-BG, Meta/TikTok 360° reels, and interactive Shopify .GLB viewers in one pipeline.",
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="rounded-xl border border-white/5 bg-obsidian/50 p-5"
              >
                <feat.icon className="h-5 w-5 text-champagne" />
                <h3 className="mt-3 text-sm font-semibold text-ivory">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4K Portfolio Gallery */}
        <section id="portfolio" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-champagne">
                Real Pipeline Output
              </div>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
                Every Angle. One Flat Label.
              </h2>
            </div>
            <p className="max-w-md text-sm text-white/65">
              Switch between Editorial Hero, Amazon Pure-White, Macro Detail,
              and 360° MP4 Turntable — all ray-traced from a single 2D label
              artwork file.
            </p>
          </div>

          <PortfolioGallery />
        </section>

        {/* How It Works */}
        <section
          id="workflow"
          className="border-y border-white/10 bg-surface/40 py-20"
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center">
              <div className="text-xs font-semibold uppercase tracking-widest text-champagne">
                Simple 3-Step Workflow
              </div>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
                From Flat PDF to Store-Ready Assets
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Send Label & Dimensions",
                  desc: "Share your flat PNG/AI/PDF label, container type (dropper, jar, can, box), and a reference photo or moodboard.",
                },
                {
                  step: "02",
                  title: "Approve Your Lighting Preview",
                  desc: "Within 24 hours, inspect your 3D angle, material finish, and interactive spin link — request tweaks with zero guesswork.",
                },
                {
                  step: "03",
                  title: "Download 4K & 360° Deliverables",
                  desc: "Receive crisp 4K PNGs, Amazon pure-white packshots, 360° MP4 reels, and Shopify-ready .GLB files.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/10 bg-obsidian p-7"
                >
                  <div className="font-serif text-3xl font-bold text-champagne/80">
                    {item.step}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Free Beta Tiers */}
        <section id="pricing" className="mx-auto max-w-7xl px-6 py-20">
          <div className="text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-champagne">
              Free Early Access Program
            </div>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
              Try Studio-Grade 3D Visuals for Free
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/65">
              We&apos;re onboarding our first wave of founding DTC brands at $0
              to gather real-world feedback and showcase results — no credit
              card required.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {PRICING.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border p-7 ${
                  plan.featured
                    ? "border-champagne bg-gradient-to-b from-champagne/10 to-surface shadow-2xl"
                    : "border-white/10 bg-surface"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 right-6 rounded-full bg-champagne px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-obsidian">
                    Free Beta Spot
                  </span>
                )}
                <div className="text-sm font-semibold text-champagne">
                  {plan.name}
                </div>
                <div className="mt-3 flex items-baseline gap-2.5">
                  <span className="font-serif text-4xl font-bold text-ivory">
                    {plan.price}
                  </span>
                  {plan.originalPrice && (
                    <span className="text-sm text-white/35 line-through">
                      {plan.originalPrice}
                    </span>
                  )}
                  <span className="text-xs text-white/50">{plan.cadence}</span>
                </div>
                <p className="mt-3 text-sm text-white/65">{plan.description}</p>

                <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6 text-sm text-white/80">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#brief"
                  className={`mt-8 block rounded-xl py-3 text-center text-sm font-semibold transition ${
                    plan.featured
                      ? "bg-champagne text-obsidian hover:bg-champagne/90"
                      : "border border-white/15 bg-white/[0.04] text-ivory hover:bg-white/10"
                  }`}
                >
                  Claim {plan.name}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Brief Intake Form */}
        <section id="brief" className="mx-auto max-w-4xl px-6 pb-24 pt-6">
          <BriefForm />
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-white/45">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-champagne" /> 100% Commercial
              Usage Rights Included
            </span>
            <span>·</span>
            <span>No Upfront Deposit Required for Test Shot</span>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10 text-center text-xs text-white/45">
        <div className="mx-auto max-w-7xl px-6">
          © {new Date().getFullYear()} LumaPack 3D Studio. Precision 3D
          Rendering for E-Commerce &amp; Scientific Visualization.
        </div>
      </footer>
    </div>
  );
}
