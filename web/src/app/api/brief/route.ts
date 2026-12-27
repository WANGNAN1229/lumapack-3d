import { NextRequest, NextResponse } from "next/server";
import { appendFile, mkdir } from "fs/promises";
import path from "path";

interface BriefPayload {
  name: string;
  email: string;
  brandName: string;
  storeUrl?: string;
  category: string;
  packageTier: string;
  skuCount: number;
  labelLink?: string;
  notes?: string;
  freeSampleRequested: boolean;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<BriefPayload>;

    if (!body.name?.trim() || !body.email?.trim() || !body.brandName?.trim()) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and brand name." },
        { status: 400 }
      );
    }

    const record = {
      name: body.name.trim(),
      email: body.email.trim(),
      brand_name: body.brandName.trim(),
      store_url: body.storeUrl?.trim() || null,
      category: body.category || "Skincare / Dropper Bottle",
      package_tier: body.packageTier || "Growth Pack ($349)",
      sku_count: Math.max(1, Math.min(50, Number(body.skuCount) || 1)),
      label_link: body.labelLink?.trim() || null,
      notes: body.notes?.trim() || null,
      free_sample_requested: Boolean(body.freeSampleRequested),
    };

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (supabaseUrl && supabaseKey) {
      const resp = await fetch(`${supabaseUrl}/rest/v1/render_briefs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "return=representation",
        },
        body: JSON.stringify(record),
      });

      if (!resp.ok) {
        const errText = await resp.text();
        console.error("[LumaPack Brief] Supabase insert failed:", errText);
        return NextResponse.json(
          { error: "Could not save brief to database. Please retry." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, storage: "supabase" });
    }

    // Structured log visible in Vercel Runtime Logs (zero-config production capture)
    console.log(
      "[LUMAPACK_NEW_BRIEF]",
      JSON.stringify({ ...record, created_at: new Date().toISOString() })
    );

    // Local JSONL backup only when running outside Vercel's read-only serverless FS
    if (!process.env.VERCEL) {
      const dataDir = path.join(process.cwd(), "data");
      await mkdir(dataDir, { recursive: true });
      await appendFile(
        path.join(dataDir, "briefs.jsonl"),
        JSON.stringify({ ...record, created_at: new Date().toISOString() }) + "\n",
        "utf-8"
      );
    }

    return NextResponse.json({ ok: true, storage: process.env.VERCEL ? "vercel_logs" : "local" });
  } catch (err) {
    console.error("[LumaPack Brief] Unexpected error:", err);
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
