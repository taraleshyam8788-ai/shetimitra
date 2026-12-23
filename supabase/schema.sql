-- ShetiMitra shared backend starter schema (Supabase)
-- Run in Supabase SQL Editor. Auth users must sign in through Supabase Auth.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  full_name text not null,
  phone text,
  village text not null,
  role text not null check (role in ('farmer','worker')),
  available boolean not null default false,
  skills text,
  expected_wage integer check (expected_wage is null or expected_wage >= 0),
  created_at timestamptz not null default now()
);
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  farmer_id uuid not null references public.profiles(id) on delete cascade,
  work_type text not null,
  village text not null,
  work_date date not null,
  workers_needed integer not null check (workers_needed between 1 and 100),
  daily_wage integer not null check (daily_wage > 0),
  details text,
  status text not null default 'open' check (status in ('open','closed')),
  created_at timestamptz not null default now()
);
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.jobs(id) on delete cascade,
  farmer_id uuid not null references public.profiles(id) on delete cascade,
  worker_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'requested' check (status in ('requested','accepted','declined','cancelled')),
  created_at timestamptz not null default now(),
  unique(job_id, worker_id)
);
alter table public.profiles enable row level security;
alter table public.jobs enable row level security;
alter table public.bookings enable row level security;
-- Authenticated users can see profiles for local matching; restrict sensitive phone visibility in production via a view/RPC.
create policy "authenticated can read profiles" on public.profiles for select to authenticated using (true);
create policy "users insert own profile" on public.profiles for insert to authenticated with check (id = auth.uid());
create policy "users update own profile" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "authenticated read jobs" on public.jobs for select to authenticated using (true);
create policy "farmers create jobs" on public.jobs for insert to authenticated with check (farmer_id = auth.uid() and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='farmer'));
create policy "farmers update own jobs" on public.jobs for update to authenticated using (farmer_id=auth.uid()) with check (farmer_id=auth.uid());
create policy "participants read bookings" on public.bookings for select to authenticated using (farmer_id=auth.uid() or worker_id=auth.uid());
create policy "worker request job" on public.bookings for insert to authenticated with check (worker_id=auth.uid() and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='worker'));
create policy "farmer updates booking" on public.bookings for update to authenticated using (farmer_id=auth.uid()) with check (farmer_id=auth.uid());
