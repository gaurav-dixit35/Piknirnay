-- PikNirnay backend foundation. Apply with the Supabase SQL Editor or Supabase CLI.
-- No example/demo price, calendar, or fertilizer records are inserted here.

create schema if not exists private;

create type public.app_role as enum ('farmer', 'expert', 'admin');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  farm_data jsonb not null default '{}'::jsonb check (jsonb_typeof(farm_data) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid not null references auth.users (id) on delete cascade,
  role public.app_role not null default 'farmer',
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

create table public.expert_cases (
  id uuid primary key default gen_random_uuid(),
  farmer_id uuid not null references auth.users (id) on delete cascade,
  assigned_expert_id uuid references auth.users (id) on delete set null,
  idempotency_key uuid not null,
  category text not null check (category in ('Crop choice', 'Soil & water', 'Weather', 'Market prices', 'Pest or disease', 'Other')),
  message text not null check (char_length(btrim(message)) between 4 and 500),
  status text not null default 'submitted' check (status in ('submitted', 'assigned', 'answered', 'closed')),
  expert_reply text check (expert_reply is null or char_length(expert_reply) <= 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (farmer_id, idempotency_key)
);

create index expert_cases_farmer_recent_idx on public.expert_cases (farmer_id, created_at desc);
create index expert_cases_assignee_status_idx on public.expert_cases (assigned_expert_id, status, created_at desc);

create table public.audit_events (
  id bigint generated always as identity primary key,
  actor_user_id uuid references auth.users (id) on delete set null,
  event_type text not null,
  entity_type text not null,
  entity_id text not null,
  changed_fields text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table public.market_price_observations (
  id uuid primary key default gen_random_uuid(),
  commodity_id text not null,
  commodity_name text not null,
  market_id text not null,
  market_name text not null,
  district text not null,
  observed_on date not null,
  min_price numeric(12, 2) not null check (min_price >= 0),
  max_price numeric(12, 2) not null check (max_price >= min_price),
  modal_price numeric(12, 2) not null check (modal_price between min_price and max_price),
  unit text not null,
  source_name text not null,
  source_record_id text not null,
  source_url text not null check (source_url like 'https://%'),
  fetched_at timestamptz not null default now(),
  published boolean not null default false,
  unique (source_name, source_record_id)
);

create index market_prices_lookup_idx on public.market_price_observations (commodity_id, market_id, observed_on desc) where published;

create table public.sowing_windows (
  id uuid primary key default gen_random_uuid(),
  crop_id text not null,
  season text not null check (season in ('Kharif', 'Rabi')),
  district text not null,
  taluka text,
  earliest_start date not null,
  preferred_start date not null,
  preferred_end date not null,
  latest_end date not null,
  source_name text not null,
  source_url text not null check (source_url like 'https://%'),
  source_season text not null,
  reviewer text,
  reviewed_at timestamptz,
  status text not null default 'draft' check (status in ('draft', 'reviewed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (earliest_start <= preferred_start and preferred_start <= preferred_end and preferred_end <= latest_end),
  check ((status = 'draft' and reviewed_at is null) or (status = 'reviewed' and reviewer is not null and reviewed_at is not null))
);

create index sowing_windows_lookup_idx on public.sowing_windows (crop_id, season, district, taluka, status);

create table public.fertilizer_topics (
  id text primary key,
  category text not null,
  title jsonb not null check (jsonb_typeof(title) = 'object'),
  summary jsonb not null check (jsonb_typeof(summary) = 'object'),
  content jsonb not null check (jsonb_typeof(content) = 'object'),
  safety jsonb not null check (jsonb_typeof(safety) = 'object'),
  source_name text not null,
  source_url text not null check (source_url like 'https://%'),
  reviewer text,
  reviewed_at timestamptz,
  status text not null default 'draft' check (status in ('draft', 'reviewed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((status = 'draft' and reviewed_at is null) or (status = 'reviewed' and reviewer is not null and reviewed_at is not null))
);

create or replace function private.has_app_role(requested_role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = (select auth.uid())
      and role = requested_role
  );
$$;

revoke all on function private.has_app_role(public.app_role) from public, anon;
grant usage on schema private to authenticated;
grant execute on function private.has_app_role(public.app_role) to authenticated;

create or replace function public.backend_health()
returns table(status text, schema_version integer)
language sql
stable
security invoker
set search_path = ''
as $$ select 'ok'::text, 1::integer $$;

revoke all on function public.backend_health() from public;
grant execute on function public.backend_health() to anon, authenticated;

create or replace function private.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(nullif(btrim(new.raw_user_meta_data ->> 'display_name'), ''), split_part(coalesce(new.email, ''), '@', 1))
  )
  on conflict (id) do nothing;

  insert into public.user_roles (user_id, role)
  values (new.id, 'farmer'::public.app_role)
  on conflict (user_id, role) do nothing;

  return new;
end;
$$;

revoke all on function private.handle_new_auth_user() from public, anon, authenticated;
drop trigger if exists on_auth_user_created_piknirnay on auth.users;
create trigger on_auth_user_created_piknirnay
  after insert on auth.users
  for each row execute function private.handle_new_auth_user();

create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at before update on public.profiles
  for each row execute function private.set_updated_at();
create trigger expert_cases_set_updated_at before update on public.expert_cases
  for each row execute function private.set_updated_at();
create trigger sowing_windows_set_updated_at before update on public.sowing_windows
  for each row execute function private.set_updated_at();
create trigger fertilizer_topics_set_updated_at before update on public.fertilizer_topics
  for each row execute function private.set_updated_at();

create or replace function private.audit_piknirnay_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  changed text[];
  record_id text;
  event_name text;
begin
  if tg_op = 'INSERT' then
    select coalesce(array_agg(keys.key order by keys.key), '{}'::text[])
      into changed
      from jsonb_object_keys(to_jsonb(new)) as keys(key)
      where keys.key not in ('farm_data', 'message', 'expert_reply');
    record_id := coalesce(to_jsonb(new) ->> 'id', to_jsonb(new) ->> 'user_id', 'unknown');
    event_name := 'created';
  else
    select coalesce(array_agg(new_row.key order by new_row.key), '{}'::text[])
      into changed
      from jsonb_each(to_jsonb(new)) as new_row(key, value)
      join jsonb_each(to_jsonb(old)) as old_row(key, value) using (key)
      where new_row.value is distinct from old_row.value
        and new_row.key not in ('farm_data', 'message', 'expert_reply');
    if tg_table_name = 'profiles' then
      select changed || coalesce(array_agg('farm_data.' || coalesce(new_farm.key, old_farm.key) order by coalesce(new_farm.key, old_farm.key)), '{}'::text[])
        into changed
        from jsonb_each(coalesce(to_jsonb(new) -> 'farm_data', '{}'::jsonb)) as new_farm(key, value)
        full outer join jsonb_each(coalesce(to_jsonb(old) -> 'farm_data', '{}'::jsonb)) as old_farm(key, value) using (key)
        where new_farm.value is distinct from old_farm.value;
    end if;
    record_id := coalesce(to_jsonb(new) ->> 'id', to_jsonb(new) ->> 'user_id', 'unknown');
    event_name := 'updated';
  end if;

  insert into public.audit_events (actor_user_id, event_type, entity_type, entity_id, changed_fields)
  values (auth.uid(), tg_table_name || '.' || event_name, tg_table_name, record_id, changed);
  return new;
end;
$$;

revoke all on function private.audit_piknirnay_change() from public, anon, authenticated;
create trigger audit_profile_changes after insert or update on public.profiles
  for each row execute function private.audit_piknirnay_change();
create trigger audit_case_changes after insert or update on public.expert_cases
  for each row execute function private.audit_piknirnay_change();

create or replace function private.audit_role_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_user_id uuid;
  operation text;
begin
  target_user_id := coalesce(new.user_id, old.user_id);
  operation := case when tg_op = 'INSERT' then 'created' else 'deleted' end;
  insert into public.audit_events (actor_user_id, event_type, entity_type, entity_id, changed_fields)
  values (auth.uid(), 'user_roles.' || operation, 'user_roles', target_user_id::text, array['role']);
  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$$;

revoke all on function private.audit_role_change() from public, anon, authenticated;
create trigger audit_role_grants after insert or delete on public.user_roles
  for each row execute function private.audit_role_change();

create or replace function private.limit_expert_case_submissions()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  recent_count integer;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(new.farmer_id::text, 0));
  select count(*)::integer into recent_count
  from public.expert_cases
  where farmer_id = new.farmer_id
    and created_at > pg_catalog.now() - interval '1 hour';

  if recent_count >= 10 then
    raise exception using errcode = 'P0001', message = 'case_submission_rate_limited';
  end if;
  return new;
end;
$$;

revoke all on function private.limit_expert_case_submissions() from public, anon, authenticated;
create trigger limit_case_submissions before insert on public.expert_cases
  for each row execute function private.limit_expert_case_submissions();

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.expert_cases enable row level security;
alter table public.audit_events enable row level security;
alter table public.market_price_observations enable row level security;
alter table public.sowing_windows enable row level security;
alter table public.fertilizer_topics enable row level security;

grant usage on schema public to anon, authenticated;

revoke all on table public.profiles, public.user_roles, public.expert_cases, public.audit_events,
  public.market_price_observations, public.sowing_windows, public.fertilizer_topics from anon, authenticated;

grant select, update (display_name, farm_data) on public.profiles to authenticated;
grant select on public.user_roles to authenticated;
grant select, insert (farmer_id, idempotency_key, category, message), update (status, expert_reply) on public.expert_cases to authenticated;
grant select on public.audit_events to authenticated;
grant select on public.market_price_observations, public.sowing_windows, public.fertilizer_topics to anon, authenticated;

create policy profiles_read_self on public.profiles for select to authenticated
  using ((select auth.uid()) = id);
create policy profiles_update_self on public.profiles for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy roles_read_self_or_admin on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()) or (select private.has_app_role('admin'::public.app_role)));

create policy cases_read_participant_or_admin on public.expert_cases for select to authenticated
  using (
    farmer_id = (select auth.uid())
    or (assigned_expert_id = (select auth.uid()) and (select private.has_app_role('expert'::public.app_role)))
    or (select private.has_app_role('admin'::public.app_role))
  );
create policy farmers_submit_own_cases on public.expert_cases for insert to authenticated
  with check (
    farmer_id = (select auth.uid())
    and (select private.has_app_role('farmer'::public.app_role))
    and status = 'submitted'
    and assigned_expert_id is null
    and expert_reply is null
  );
create policy experts_update_open_cases on public.expert_cases for update to authenticated
  using (
    assigned_expert_id = (select auth.uid())
    and (select private.has_app_role('expert'::public.app_role))
    and status in ('submitted', 'assigned')
  )
  with check (
    assigned_expert_id = (select auth.uid())
    and (select private.has_app_role('expert'::public.app_role))
    and status in ('assigned', 'answered', 'closed')
  );
create policy admins_update_cases on public.expert_cases for update to authenticated
  using ((select private.has_app_role('admin'::public.app_role)))
  with check ((select private.has_app_role('admin'::public.app_role)));

create policy audit_read_admin on public.audit_events for select to authenticated
  using ((select private.has_app_role('admin'::public.app_role)));

create policy published_market_prices_read on public.market_price_observations for select to anon, authenticated
  using (published);
create policy reviewed_sowing_windows_read on public.sowing_windows for select to anon, authenticated
  using (status = 'reviewed');
create policy reviewed_fertilizer_topics_read on public.fertilizer_topics for select to anon, authenticated
  using (status = 'reviewed');

comment on table public.market_price_observations is 'Only source-backed, explicitly published observations are visible to app users.';
comment on table public.sowing_windows is 'Only reviewer-approved crop/location windows are visible to app users.';
comment on table public.fertilizer_topics is 'Only reviewed educational content is visible to app users; no dosage records are part of this schema.';
comment on table public.audit_events is 'Stores actor/action/field names only; sensitive values and expert messages are intentionally excluded.';
