-- LUXETIME: jalankan seluruh SQL ini satu kali di Supabase > SQL Editor > New query.
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references auth.users(id) on delete restrict,
  customer_name text not null,
  customer_email text,
  customer_phone text not null,
  items jsonb not null,
  total numeric(20,0) not null default 0 check (total >= 0),
  status text not null default 'Menunggu'
    check (status in ('Menunggu','Diproses','Selesai','Dibatalkan')),
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

-- Fungsi admin: hanya email admin LUXETIME yang ditentukan di bawah.
create or replace function public.is_luxetime_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) = 'tempangggg@gmail.com';
$$;

grant execute on function public.is_luxetime_admin() to authenticated;

drop policy if exists "LUXETIME customers create own orders" on public.orders;
create policy "LUXETIME customers create own orders"
on public.orders for insert to authenticated
with check (customer_id = (select auth.uid()));

drop policy if exists "LUXETIME customers read own orders" on public.orders;
create policy "LUXETIME customers read own orders"
on public.orders for select to authenticated
using (customer_id = (select auth.uid()));

drop policy if exists "LUXETIME admin read all orders" on public.orders;
create policy "LUXETIME admin read all orders"
on public.orders for select to authenticated
using ((select public.is_luxetime_admin()));

drop policy if exists "LUXETIME admin update orders" on public.orders;
create policy "LUXETIME admin update orders"
on public.orders for update to authenticated
using ((select public.is_luxetime_admin()))
with check ((select public.is_luxetime_admin()));

grant select, insert, update on public.orders to authenticated;
