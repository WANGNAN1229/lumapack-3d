"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, Send, Sparkles } from "lucide-react";

export default function BriefForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brandName, setBrandName] = useState("");
  const [storeUrl, setStoreUrl] = useState("");
  const [category, setCategory] = useState("Skincare / Dropper Bottle");
  const [packageTier, setPackageTier] = useState("Founder Beta Pack ($0 Free)");
  const [skuCount, setSkuCount] = useState(1);
  const [labelLink, setLabelLink] = useState("");
  const [notes, setNotes] = useState("");
  const [freeSample, setFreeSample] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          brandName,
          storeUrl,
          category,
          packageTier,
          skuCount,
          labelLink,
          notes,
          freeSampleRequested: freeSample,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit brief");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-950/20 p-10 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
        <h3 className="mt-4 font-serif text-2xl font-semibold text-ivory">
          Brief Received — We&apos;re On It
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-white/70">
          Thanks, {name}! We&apos;ll review your packaging specs for{" "}
          <span className="text-champagne font-medium">{brandName}</span> and
          reply to <span className="text-ivory">{email}</span> within 12 hours
          with your timeline{freeSample ? " and complimentary test render" : ""}.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setBrandName("");
            setNotes("");
          }}
          className="mt-6 rounded-full border border-white/15 px-5 py-2 text-xs font-medium text-white/80 hover:bg-white/10"
        >
          Submit another product
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-surface p-6 sm:p-8"
    >
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-ivory">
            Claim Your Free Beta 3D Render
          </h3>
          <p className="mt-1 text-sm text-white/60">
            100% free during Early Access (no credit card required). Drop a link
            to your flat label and we&apos;ll reply within 12 hours.
          </p>
        </div>
        <span className="hidden shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border border-champagne/40 bg-champagne/10 px-3 py-1 text-xs font-medium text-champagne sm:inline-flex">
          <Sparkles className="h-3.5 w-3.5" /> 48h Turnaround
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/75">
            Your Name *
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="w-full rounded-xl border border-white/10 bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-white/30 focus:border-champagne focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/75">
            Work Email *
          </label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@yourbrand.com"
            className="w-full rounded-xl border border-white/10 bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-white/30 focus:border-champagne focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/75">
            Brand Name *
          </label>
          <input
            required
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            placeholder="Aura Botanicals"
            className="w-full rounded-xl border border-white/10 bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-white/30 focus:border-champagne focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/75">
            Shopify / Amazon Store URL
          </label>
          <input
            value={storeUrl}
            onChange={(e) => setStoreUrl(e.target.value)}
            placeholder="https://yourbrand.com"
            className="w-full rounded-xl border border-white/10 bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-white/30 focus:border-champagne focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/75">
            Product Packaging Type
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-obsidian px-3.5 py-2.5 text-sm text-ivory focus:border-champagne focus:outline-none"
          >
            <option>Skincare / Dropper Bottle</option>
            <option>Supplement / Nootropic Jar</option>
            <option>Beverage Aluminum Can</option>
            <option>Cosmetic Tube / Pump Bottle</option>
            <option>Coffee Bag / Rigid Gift Box</option>
            <option>Custom Hardware / Other</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/75">
            Selected Package
          </label>
          <select
            value={packageTier}
            onChange={(e) => setPackageTier(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-obsidian px-3.5 py-2.5 text-sm text-ivory focus:border-champagne focus:outline-none"
          >
            <option>Free Test Shot ($0)</option>
            <option>Founder Beta Pack ($0 Free)</option>
            <option>Full 3D Product Detail Page (Amazon A+ / Shopify / 상세페이지)</option>
            <option>Multi-SKU Catalog (Custom)</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/75">
            Number of SKUs / Flavors
          </label>
          <input
            type="number"
            min={1}
            max={50}
            value={skuCount}
            onChange={(e) => setSkuCount(Number(e.target.value))}
            className="w-full rounded-xl border border-white/10 bg-obsidian px-3.5 py-2.5 text-sm text-ivory focus:border-champagne focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/75">
            Label Artwork Link (Drive / Dropbox / Figma)
          </label>
          <input
            value={labelLink}
            onChange={(e) => setLabelLink(e.target.value)}
            placeholder="https://drive.google.com/..."
            className="w-full rounded-xl border border-white/10 bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-white/30 focus:border-champagne focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-medium text-white/75">
          Bottle Dimensions, Finish & Lighting Notes
        </label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. 30mL frosted glass, gold collar, Amazon A+ or Coupang/SmartStore 860px 상세페이지 in EN/KR..."
          className="w-full rounded-xl border border-white/10 bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-white/30 focus:border-champagne focus:outline-none"
        />
      </div>

      <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-xs text-white/75">
        <input
          type="checkbox"
          checked={freeSample}
          onChange={(e) => setFreeSample(e.target.checked)}
          className="h-4 w-4 rounded border-white/20 bg-obsidian accent-champagne"
        />
        <span>
          Yes — send me <strong>1 complimentary test render</strong> using my
          flat label before I commit.
        </span>
      </label>

      {error && (
        <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-950/40 px-4 py-2.5 text-xs text-rose-200">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-champagne px-6 py-3.5 text-sm font-semibold text-obsidian transition hover:bg-champagne/90 disabled:opacity-50"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Sending Request..." : "Claim My Free 3D Render"}
      </button>
    </form>
  );
}
