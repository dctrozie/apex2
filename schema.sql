-- Run this entire file in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.customer_accounts (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  username_hash text not null unique,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  last_login_at timestamptz
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  category text not null default 'General',
  price_cents integer not null check (price_cents >= 0),
  image_url text,
  emoji text not null default '📦',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customer_accounts(id),
  customer_username text not null,
  customer_name text not null,
  contact_email text not null,
  payment_method text not null default 'Manual payment',
  status text not null default 'pending'
    check (status in ('pending','processing','completed','cancelled')),
  total_cents integer not null check (total_cents >= 0),
  items jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists products_active_created_idx on public.products(active, created_at desc);
create index if not exists orders_created_idx on public.orders(created_at desc);
create index if not exists orders_customer_idx on public.orders(customer_id, created_at desc);

-- Browser clients receive no direct table permissions. All writes/read operations
-- in this starter go through server routes using the service-role key.
alter table public.customer_accounts enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;

revoke all on public.customer_accounts from anon, authenticated;
revoke all on public.products from anon, authenticated;
revoke all on public.orders from anon, authenticated;

-- No client-side policies are intentionally created.
