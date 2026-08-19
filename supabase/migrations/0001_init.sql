-- ============================================================
-- Memora — Surprise Websites
-- Migration 0001: Tables, Functions, RLS, RPC
-- Run this in: Supabase Dashboard -> SQL Editor
-- ============================================================

-- ---------- orders ----------
create table if not exists public.orders (
  id uuid primary key,
  order_number text not null unique,
  customer_name text not null,
  phone text not null,
  email text not null,
  surprise_type text not null,
  package_name text not null,
  package_price numeric(10, 2) not null default 0,
  recipient_name text not null,
  recipient_nickname text,
  relationship text,
  event_date date not null,
  personal_message text not null,
  favorite_song text,
  special_memory text,
  custom_quote text,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'in_progress', 'completed', 'cancelled')),
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'paid', 'failed', 'refunded')),
  website_url text,
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------- order_files ----------
create table if not exists public.order_files (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  file_type text not null check (file_type in ('photo', 'video', 'audio')),
  file_name text not null,
  storage_path text not null,
  file_size bigint not null default 0,
  created_at timestamptz not null default now()
);

-- ---------- admin_users ----------
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique,
  email text not null unique,
  created_at timestamptz not null default now()
);

-- ---------- order_sequences (order number generator) ----------
create table if not exists public.order_sequences (
  year integer primary key,
  last_number integer not null default 0
);

-- ---------- indexes ----------
create index if not exists orders_created_at_idx on public.orders (created_at desc);
create index if not exists orders_status_idx on public.orders (status);
create index if not exists orders_payment_status_idx on public.orders (payment_status);
create index if not exists orders_surprise_type_idx on public.orders (surprise_type);
create index if not exists orders_package_name_idx on public.orders (package_name);
create index if not exists orders_phone_idx on public.orders (phone);
create index if not exists orders_email_idx on public.orders (email);
create index if not exists orders_event_date_idx on public.orders (event_date);
create index if not exists order_files_order_id_idx on public.order_files (order_id);

-- ---------- updated_at trigger ----------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists orders_set_updated_at on public.orders;
create trigger orders_set_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

-- ============================================================
-- FUNCTIONS (defined before policies that reference them)
-- ============================================================

-- is_admin(): true when the current user is listed in admin_users
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.admin_users
    where user_id = auth.uid() or email = auth.email()
  );
$$;

-- create_order(): the ONLY way a customer can create an order.
-- Validates the payload, generates MS-YYYY-NNNNN and returns the row
-- so the customer sees their order ID.
create or replace function public.create_order(payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_year integer := extract(year from now())::integer;
  v_seq integer;
  v_number text;
  v_order public.orders;
  v_id uuid;
  v_customer_name text;
  v_phone text;
  v_email text;
  v_surprise_type text;
  v_package_name text;
  v_package_price numeric;
  v_recipient_name text;
  v_event_date date;
  v_personal_message text;
begin
  v_id := (payload->>'id')::uuid;
  v_customer_name := trim(payload->>'customer_name');
  v_phone := trim(payload->>'phone');
  v_email := lower(trim(payload->>'email'));
  v_surprise_type := payload->>'surprise_type';
  v_package_name := payload->>'package_name';
  v_package_price := coalesce((payload->>'package_price')::numeric, 0);
  v_recipient_name := trim(payload->>'recipient_name');
  v_event_date := (payload->>'event_date')::date;
  v_personal_message := trim(payload->>'personal_message');

  -- server-side validation (mirrors client validation)
  if v_id is null then raise exception 'missing order id'; end if;
  if length(v_customer_name) < 2 then raise exception 'invalid customer name'; end if;
  if v_phone !~ '^(\+91[6-9][0-9]{9}|[6-9][0-9]{9}|91[6-9][0-9]{9})$' then
    raise exception 'invalid phone number';
  end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$' then raise exception 'invalid email'; end if;
  if v_surprise_type not in (
    'birthday','anniversary','proposal','best_friend','farewell',
    'crush','family','friendship_day','valentines','countdown'
  ) then raise exception 'invalid surprise type'; end if;
  if v_package_price <= 0 then raise exception 'invalid package price'; end if;
  if length(v_recipient_name) < 2 then raise exception 'invalid recipient name'; end if;
  if v_event_date < current_date then raise exception 'event date is in the past'; end if;
  if length(v_personal_message) < 2 then raise exception 'invalid personal message'; end if;

  -- generate the next order number for this year (atomic)
  insert into public.order_sequences (year, last_number)
  values (v_year, 0)
  on conflict (year) do nothing;

  select last_number into v_seq
  from public.order_sequences
  where year = v_year
  for update;

  v_seq := coalesce(v_seq, 0) + 1;
  update public.order_sequences set last_number = v_seq where year = v_year;
  v_number := 'MS-' || v_year || '-' || lpad(v_seq::text, 5, '0');

  insert into public.orders (
    id, order_number, customer_name, phone, email,
    surprise_type, package_name, package_price,
    recipient_name, recipient_nickname, relationship,
    event_date, personal_message, favorite_song, special_memory, custom_quote
  ) values (
    v_id, v_number, v_customer_name, v_phone, v_email,
    v_surprise_type, v_package_name, v_package_price,
    v_recipient_name, nullif(trim(payload->>'recipient_nickname'), ''),
    nullif(trim(payload->>'relationship'), ''),
    v_event_date, v_personal_message,
    nullif(trim(payload->>'favorite_song'), ''),
    nullif(trim(payload->>'special_memory'), ''),
    nullif(trim(payload->>'custom_quote'), '')
  )
  returning * into v_order;

  return to_jsonb(v_order);
end;
$$;

-- create_order_file(): the ONLY way to attach uploaded files to an order.
create or replace function public.create_order_file(
  p_order_id uuid,
  p_file_type text,
  p_file_name text,
  p_storage_path text,
  p_file_size bigint
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_file public.order_files;
begin
  if p_order_id is null or length(p_file_name) < 1 or length(p_storage_path) < 1 then
    raise exception 'invalid file parameters';
  end if;
  if p_file_type not in ('photo', 'video', 'audio') then
    raise exception 'invalid file type';
  end if;
  if p_file_size < 0 or p_file_size > 104857600 then
    raise exception 'invalid file size';
  end if;

  insert into public.order_files (order_id, file_type, file_name, storage_path, file_size)
  values (p_order_id, p_file_type, p_file_name, p_storage_path, p_file_size)
  returning * into v_file;

  return to_jsonb(v_file);
end;
$$;

-- ============================================================
-- ROW LEVEL SECURITY
-- Customers can ONLY create orders (via RPC above). They can
-- never read, update or delete existing orders.
-- Authenticated users get full access ONLY when they are admins.
-- ============================================================
alter table public.orders enable row level security;
alter table public.order_files enable row level security;
alter table public.admin_users enable row level security;
alter table public.order_sequences enable row level security;

-- Orders: admin full access (customers create orders ONLY through the
-- create_order RPC, which runs with the table owner's privileges)
drop policy if exists "orders_admin_all" on public.orders;
create policy "orders_admin_all"
  on public.orders for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- order_files: admin full access (customers never touch this table directly)
drop policy if exists "order_files_admin_all" on public.order_files;
create policy "order_files_admin_all"
  on public.order_files for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- admin_users / order_sequences: no direct access (only via RPC functions)

-- ---------- defense in depth ----------
revoke all on table public.orders from anon;
revoke all on table public.order_files from anon;
revoke all on table public.admin_users from anon;
revoke all on table public.order_sequences from anon;
grant execute on function public.create_order(jsonb) to anon, authenticated;
grant execute on function public.create_order_file(uuid, text, text, text, bigint) to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;