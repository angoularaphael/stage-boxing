create table if not exists public.deleted_records (
  id uuid primary key default gen_random_uuid(),
  source_table text not null,
  source_id text not null,
  payload jsonb not null,
  deleted_at timestamptz not null default now(),
  deleted_by text
);

create index if not exists deleted_records_source_idx
  on public.deleted_records (source_table, source_id, deleted_at desc);

alter table public.deleted_records enable row level security;

alter table public.stage_orders add column if not exists deleted_at timestamptz;

create index if not exists stage_orders_alive_idx
  on public.stage_orders (club, created_at desc)
  where deleted_at is null;
