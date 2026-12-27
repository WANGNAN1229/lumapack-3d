# LumaPack 3D — E-Commerce 3D Rendering Pipeline & Studio Website

A complete RTX 5090–powered 3D product rendering pipeline + English studio website built for Shopify DTC, Amazon FBA, and Kickstarter brands.

## Project Structure

- `pipeline/` — Parametric Blender 5.3 Cycles OptiX render engine (`render_product.py`, `render.ps1`, `generate_sample_labels.ps1`)
- `labels/` — 2D client label artwork PNGs (`2400x1400` / `2400x1200` / `2400x1600`)
- `outputs/` — Generated 4K PNGs, Amazon pure-white packshots, macro detail shots, `.glb` Shopify 3D models, `.blend` studio scenes, and 360° MP4 turntable videos
- `web/` — Next.js + Three.js English studio website with interactive 3D product stage, portfolio switcher, pricing, and brief intake API
- `supabase/schema.sql` — Ready-to-run Supabase SQL schema for storing client briefs
- `outreach/OUTREACH_KIT.md` — Copy-paste Upwork, Fiverr, Reddit, X, and Cold Email client acquisition templates

## Render a New Client Order in 1 Command

Drop the client's flat label PNG into `labels/`, then run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\pipeline\render.ps1 `
  -Template serum_bottle `
  -Label .\labels\client_label.png `
  -Name client_brand `
  -Res 2048 `
  -Samples 128 `
  -ExportGlb -WhiteShot -DetailShot -Turntable -SaveBlend
```

Available templates: `serum_bottle`, `supplement_jar`, `beverage_can`.

## Preview & Deploy the English Website

```powershell
cd web
npm.cmd run dev
```

Deploy to Vercel:
1. Link `web/` to Vercel (or run `vercel --prod` inside `web/`).
2. Optional: run `supabase/schema.sql` in your Supabase project and set `NEXT_PUBLIC_SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` in Vercel Environment Variables.
