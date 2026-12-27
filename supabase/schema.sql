-- LumaPack 3D — Client Brief Intake Table for Supabase
create table if not exists public.render_briefs (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  brand_name text not null,
  store_url text,
  category text not null,
  package_tier text not null,
  sku_count integer not null default 1,
  label_link text,
  notes text,
  free_sample_requested boolean not null default true,
  status text not null default 'new'
);

alter table public.render_briefs enable row level security;

-- Allow server-side service role full access; block anonymous reads
create policy "Service role manages render_briefs"
  on public.render_briefs
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');
