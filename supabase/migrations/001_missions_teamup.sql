-- CampusLift 2.0: Missions + TeamUp schema with row level security.
-- REVIEW BEFORE RUNNING. Run once in the Supabase SQL editor. Idempotent where possible.
-- Does not modify auth.*, existing skill_progress, or any existing policies.

-- ---------- admins (moderators) ----------
create table if not exists public.admins (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.admins enable row level security;
-- no policies: only the service role / SQL editor can manage admins.

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ---------- profiles (extend if it already exists) ----------
create table if not exists public.profiles (id uuid primary key references auth.users(id) on delete cascade);
alter table public.profiles
  add column if not exists display_name text,
  add column if not exists university text,
  add column if not exists country text,
  add column if not exists field_of_study text,
  add column if not exists study_level text,
  add column if not exists bio text,
  add column if not exists skills text[] not null default '{}',
  add column if not exists interests text[] not null default '{}',
  add column if not exists looking_for_team boolean not null default false,
  add column if not exists created_at timestamptz not null default now();
alter table public.profiles enable row level security;

drop policy if exists "profiles_read_signed_in" on public.profiles;
create policy "profiles_read_signed_in" on public.profiles for select to authenticated using (true);
drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles for insert to authenticated with check (id = auth.uid());
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- ---------- organisations ----------
create table if not exists public.organisations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 120),
  website text,
  description text,
  verified boolean not null default false,          -- only admins can set
  created_at timestamptz not null default now()
);
alter table public.organisations enable row level security;

drop policy if exists "orgs_read" on public.organisations;
create policy "orgs_read" on public.organisations for select using (true);
drop policy if exists "orgs_insert_own" on public.organisations;
create policy "orgs_insert_own" on public.organisations for insert to authenticated
  with check (owner_id = auth.uid() and verified = false);
drop policy if exists "orgs_update_own" on public.organisations;
create policy "orgs_update_own" on public.organisations for update to authenticated
  using (owner_id = auth.uid()) with check (owner_id = auth.uid() and verified = false);
drop policy if exists "orgs_admin_all" on public.organisations;
create policy "orgs_admin_all" on public.organisations for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ---------- missions ----------
create table if not exists public.missions (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organisations(id) on delete cascade,
  title text not null check (char_length(title) between 5 and 160),
  category text not null,
  difficulty text not null check (difficulty in ('beginner','intermediate','advanced')),
  summary text not null,
  problem text, objectives text, requirements text, eligibility text, deliverables text, evaluation text,
  skills text[] not null default '{}',
  deadline date not null,
  status text not null default 'pending' check (status in ('pending','open','closed','rejected')),
  sponsored boolean not null default false,          -- only admins can set
  created_at timestamptz not null default now()
);
create index if not exists missions_status_deadline on public.missions(status, deadline);
alter table public.missions enable row level security;

create or replace function public.owns_org(org uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.organisations where id = org and owner_id = auth.uid());
$$;

-- anyone (even signed out) may read approved missions; owners see their own at any status
drop policy if exists "missions_read_open" on public.missions;
create policy "missions_read_open" on public.missions for select using (status in ('open','closed'));
drop policy if exists "missions_read_own" on public.missions;
create policy "missions_read_own" on public.missions for select to authenticated using (public.owns_org(org_id));
drop policy if exists "missions_insert_own" on public.missions;
create policy "missions_insert_own" on public.missions for insert to authenticated
  with check (public.owns_org(org_id) and status = 'pending' and sponsored = false);
drop policy if exists "missions_update_own" on public.missions;
create policy "missions_update_own" on public.missions for update to authenticated
  using (public.owns_org(org_id))
  with check (public.owns_org(org_id) and status in ('pending','closed') and sponsored = false);
drop policy if exists "missions_admin_all" on public.missions;
create policy "missions_admin_all" on public.missions for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ---------- mission participation + submissions ----------
create table if not exists public.mission_participants (
  mission_id uuid not null references public.missions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'joined' check (status in ('joined','submitted','withdrawn')),
  submission_url text,
  submission_note text,
  joined_at timestamptz not null default now(),
  submitted_at timestamptz,
  primary key (mission_id, user_id)
);
alter table public.mission_participants enable row level security;

drop policy if exists "mp_read_own" on public.mission_participants;
create policy "mp_read_own" on public.mission_participants for select to authenticated using (user_id = auth.uid());
drop policy if exists "mp_read_org" on public.mission_participants;
create policy "mp_read_org" on public.mission_participants for select to authenticated
  using (exists (select 1 from public.missions m where m.id = mission_id and public.owns_org(m.org_id)));
drop policy if exists "mp_join" on public.mission_participants;
create policy "mp_join" on public.mission_participants for insert to authenticated
  with check (user_id = auth.uid() and status = 'joined'
    and exists (select 1 from public.missions m where m.id = mission_id and m.status = 'open' and m.deadline >= current_date));
drop policy if exists "mp_update_own" on public.mission_participants;
create policy "mp_update_own" on public.mission_participants for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- public participant counts without exposing who joined
create or replace function public.mission_participant_count(mid uuid) returns integer
language sql stable security definer set search_path = public as $$
  select count(*)::int from public.mission_participants where mission_id = mid and status <> 'withdrawn';
$$;

-- ---------- TeamUp requests ----------
create table if not exists public.team_requests (
  id uuid primary key default gen_random_uuid(),
  from_user uuid not null references auth.users(id) on delete cascade,
  to_user uuid not null references auth.users(id) on delete cascade,
  mission_id uuid references public.missions(id) on delete set null,
  message text check (char_length(message) <= 500),
  status text not null default 'pending' check (status in ('pending','accepted','declined')),
  created_at timestamptz not null default now(),
  check (from_user <> to_user)
);
create unique index if not exists team_requests_pair on public.team_requests(from_user, to_user, coalesce(mission_id, '00000000-0000-0000-0000-000000000000'));
alter table public.team_requests enable row level security;

drop policy if exists "tr_read_parties" on public.team_requests;
create policy "tr_read_parties" on public.team_requests for select to authenticated
  using (from_user = auth.uid() or to_user = auth.uid());
drop policy if exists "tr_send" on public.team_requests;
create policy "tr_send" on public.team_requests for insert to authenticated
  with check (from_user = auth.uid() and status = 'pending');
drop policy if exists "tr_respond" on public.team_requests;
create policy "tr_respond" on public.team_requests for update to authenticated
  using (to_user = auth.uid()) with check (to_user = auth.uid() and status in ('accepted','declined'));
drop policy if exists "tr_withdraw" on public.team_requests;
create policy "tr_withdraw" on public.team_requests for delete to authenticated using (from_user = auth.uid());

-- ---------- grants ----------
grant select on public.missions, public.organisations to anon;
grant execute on function public.mission_participant_count(uuid) to anon, authenticated;
