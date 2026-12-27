"use client";

import { useState, FormEvent } from "react";

export default function BriefForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brandName, setBrandName] = useState("");
  const [storeUrl, setStoreUrl] = useState("");
  const [category, setCategory] = useState("Skincare / Dropper Bottle");
  const [packageTier, setPackageTier] = useState(
    "Free Beta Sample — 1 Hero + White Packshot ($0)"
  );
  const [skuCount, setSkuCount] = useState(1);
  const [labelLink, setLabelLink] = useState("");
  const [notes, setNotes] = useState("");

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
          freeSampleRequested: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send inquiry.");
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
      <div className="border border-line bg-stone/50 p-10">
        <div className="text-xs uppercase tracking-[0.16em] text-muted">
          Inquiry Received
        </div>
        <h3 className="mt-3 font-serif text-2xl text-ink">
          Thank you, {name}.
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
          We received your notes for{" "}
          <span className="text-ink">{brandName}</span> and will reply to{" "}
          <span className="text-ink">{email}</span> within one business day with
          a test-render timeline.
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
          className="mt-6 border-b border-ink pb-0.5 text-xs uppercase tracking-[0.14em] text-ink hover:opacity-65"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full border-b border-line bg-transparent py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.14em] text-muted">
            Name *
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.14em] text-muted">
            Email *
          </label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@brand.com"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.14em] text-muted">
            Brand *
          </label>
          <input
            required
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            placeholder="Brand name"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.14em] text-muted">
            Store / Product URL
          </label>
          <input
            value={storeUrl}
            onChange={(e) => setStoreUrl(e.target.value)}
            placeholder="Shopify, Amazon, SmartStore, or Coupang link"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-[0.14em] text-muted">
            Container Type
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`${inputClass} bg-paper`}
          >
            <option>Skincare / Dropper Bottle</option>
            <option>Supplement / Nootropic Jar</option>
            <option>Beverage Aluminum Can</option>
            <option>Cosmetic Tube / Pump Bottle</option>
            <option>Rigid Box / Pouch</option>
            <option>Other Packaging</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-[0.14em] text-muted">
            What You Need
          </label>
          <select
            value={packageTier}
            onChange={(e) => setPackageTier(e.target.value)}
            className={`${inputClass} bg-paper`}
          >
            <option>Free Beta Sample — 1 Hero + White Packshot ($0)</option>
            <option>Free Beta — 3D Visuals + Detail Page Hero ($0)</option>
            <option>Full 3D Product Detail Page (Amazon A+ / Shopify / 상세페이지)</option>
            <option>Multi-SKU Catalog / Custom CAD</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-[0.14em] text-muted">
            SKU Count
          </label>
          <input
            type="number"
            min={1}
            max={50}
            value={skuCount}
            onChange={(e) => setSkuCount(Number(e.target.value))}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-[0.14em] text-muted">
            Label File Link (Optional)
          </label>
          <input
            value={labelLink}
            onChange={(e) => setLabelLink(e.target.value)}
            placeholder="Google Drive, Dropbox, or Figma link"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="block text-[11px] uppercase tracking-[0.14em] text-muted">
          Project Notes (EN / 한국어 OK)
        </label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Container dimensions, material finish, or detail-page channel (e.g. Amazon A+, Shopify, 쿠팡/스마트스토어 860px 상세페이지)..."
          className={`${inputClass} resize-none`}
        />
      </div>

      {error && <p className="text-xs text-red-700">{error}</p>}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="bg-ink px-7 py-3.5 text-xs uppercase tracking-[0.16em] text-paper transition hover:bg-ink/85 disabled:opacity-50"
        >
          {submitting ? "Sending…" : "Send Inquiry"}
        </button>
        <span className="text-xs text-muted">
          Free early-access test render available · Reply within 24h
        </span>
      </div>
    </form>
  );
}
