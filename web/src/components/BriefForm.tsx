"use client";

import { useEffect, useState, FormEvent } from "react";
import { COPY, Lang } from "@/lib/i18n";

export default function BriefForm({ lang }: { lang: Lang }) {
  const t = COPY[lang].form;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brandName, setBrandName] = useState("");
  const [storeUrl, setStoreUrl] = useState("");
  const [category, setCategory] = useState<string>(t.categories[0]);
  const [packageTier, setPackageTier] = useState<string>(t.needs[0]);
  const [skuCount, setSkuCount] = useState(1);
  const [labelLink, setLabelLink] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setCategory(COPY[lang].form.categories[0]);
    setPackageTier(COPY[lang].form.needs[0]);
  }, [lang]);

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
        <div
          className={`text-xs tracking-[0.14em] text-muted ${
            lang === "en" ? "uppercase" : ""
          }`}
        >
          {t.doneEyebrow}
        </div>
        <h3 className="mt-3 font-serif text-2xl text-ink">
          {t.doneTitle(name)}
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
          {t.doneBody(brandName, email)}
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
          className={`mt-6 border-b border-ink pb-0.5 text-xs tracking-[0.12em] text-ink hover:opacity-65 ${
            lang === "en" ? "uppercase" : ""
          }`}
        >
          {t.doneAgain}
        </button>
      </div>
    );
  }

  const labelClass = `block text-[11px] tracking-[0.1em] text-muted ${
    lang === "en" ? "uppercase" : ""
  }`;
  const inputClass =
    "w-full border-b border-line bg-transparent py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass}>{t.name}</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePh}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>{t.email}</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.emailPh}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>{t.brand}</label>
          <input
            required
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            placeholder={t.brandPh}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>{t.storeUrl}</label>
          <input
            value={storeUrl}
            onChange={(e) => setStoreUrl(e.target.value)}
            placeholder={t.storeUrlPh}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>{t.category}</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`${inputClass} bg-paper`}
          >
            {t.categories.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>{t.need}</label>
          <select
            value={packageTier}
            onChange={(e) => setPackageTier(e.target.value)}
            className={`${inputClass} bg-paper`}
          >
            {t.needs.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>{t.skuCount}</label>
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
          <label className={labelClass}>{t.labelLink}</label>
          <input
            value={labelLink}
            onChange={(e) => setLabelLink(e.target.value)}
            placeholder={t.labelLinkPh}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>{t.notes}</label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t.notesPh}
          className={`${inputClass} resize-none`}
        />
      </div>

      {error && <p className="text-xs text-red-700">{error}</p>}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className={`bg-ink px-7 py-3.5 text-xs tracking-[0.12em] text-paper transition hover:bg-ink/85 disabled:opacity-50 ${
            lang === "en" ? "uppercase" : "font-medium"
          }`}
        >
          {submitting ? t.submitting : t.submit}
        </button>
        <span className="text-xs text-muted">{t.footnote}</span>
      </div>
    </form>
  );
}
