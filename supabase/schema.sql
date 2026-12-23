-- Top Tiny Garage: run this entire file in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_garage_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.admin_users where user_id = auth.uid()); $$;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  brand text not null,
  series text not null default '',
  scale text not null default '',
  price_inr integer not null default 279 check (price_inr >= 0),
  status text not null default 'DM to confirm' check (status in ('DM to confirm','Available','Sold out','Coming soon')),
  description text not null default '',
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end; $$;
drop trigger if exists products_updated_at on public.products;
create trigger products_updated_at before update on public.products for each row execute function public.set_updated_at();

alter table public.admin_users enable row level security;
alter table public.products enable row level security;

-- Admin membership is managed only by the project owner in SQL Editor.
drop policy if exists "Admins can read admin list" on public.admin_users;
create policy "Admins can read admin list" on public.admin_users for select to authenticated using (public.is_garage_admin());

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products" on public.products for select to anon, authenticated using (true);
drop policy if exists "Admins can insert products" on public.products;
create policy "Admins can insert products" on public.products for insert to authenticated with check (public.is_garage_admin());
drop policy if exists "Admins can update products" on public.products;
create policy "Admins can update products" on public.products for update to authenticated using (public.is_garage_admin()) with check (public.is_garage_admin());
drop policy if exists "Admins can delete products" on public.products;
create policy "Admins can delete products" on public.products for delete to authenticated using (public.is_garage_admin());

insert into public.products (name, brand, series, scale, price_inr, status, description)
select v.name, v.brand, 'Ask for details', 'Ask for details', 279, 'DM to confirm', 'DM Top Tiny Garage to confirm the exact variant, condition and availability.'
from (values ('McLaren W1','Hot Wheels'),('Ferrari Dino','Hot Wheels'),('Nissan Skyline','Hot Wheels'),('Lamborghini Countach','Welly')) as v(name,brand)
where not exists (select 1 from public.products p where lower(p.name)=lower(v.name) and lower(p.brand)=lower(v.brand));

-- Create a public image bucket for product photos. Admin-only upload/update/delete policies.
insert into storage.buckets (id, name, public) values ('product-images','product-images',true) on conflict (id) do nothing;
drop policy if exists "Public can view product images" on storage.objects;
create policy "Public can view product images" on storage.objects for select using (bucket_id = 'product-images');
drop policy if exists "Admins can upload product images" on storage.objects;
create policy "Admins can upload product images" on storage.objects for insert to authenticated with check (bucket_id = 'product-images' and public.is_garage_admin());
drop policy if exists "Admins can update product images" on storage.objects;
create policy "Admins can update product images" on storage.objects for update to authenticated using (bucket_id = 'product-images' and public.is_garage_admin()) with check (bucket_id = 'product-images' and public.is_garage_admin());
drop policy if exists "Admins can delete product images" on storage.objects;
create policy "Admins can delete product images" on storage.objects for delete to authenticated using (bucket_id = 'product-images' and public.is_garage_admin());

-- After creating the admin user in Authentication, run this with that user's UUID:
-- insert into public.admin_users (user_id) values ('PASTE-AUTH-USER-UUID-HERE');
