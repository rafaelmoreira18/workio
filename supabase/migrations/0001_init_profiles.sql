-- Enable required extensions
create extension if not exists "uuid-ossp";
create extension if not exists "postgis";
create extension if not exists "pg_trgm";

-- Enum types
create type user_role as enum ('client', 'contractor');
create type pricing_type as enum ('fixed', 'hourly', 'milestone');

-- profiles table
create table public.profiles (
  id                          uuid primary key references auth.users(id) on delete cascade,
  display_name                text not null,
  avatar_url                  text,
  bio                         text,
  location                    geometry(Point, 4326),
  location_text               text,
  active_role                 user_role not null default 'client',
  roles_enabled               user_role[] not null default '{client}',
  completeness_score          smallint not null default 0 check (completeness_score between 0 and 100),
  stripe_account_id           text,
  avg_rating_as_contractor    numeric(3,2) check (avg_rating_as_contractor between 1 and 5),
  avg_rating_as_client        numeric(3,2) check (avg_rating_as_client between 1 and 5),
  response_time_minutes       integer,
  total_reviews_as_contractor integer not null default 0,
  total_reviews_as_client     integer not null default 0,
  is_online                   boolean not null default false,
  onboarding_completed        boolean not null default false,
  created_at                  timestamptz not null default now(),
  updated_at                  timestamptz not null default now()
);

-- Spatial index for proximity queries
create index profiles_location_gist on public.profiles using gist (location);

-- Text search index
create index profiles_display_name_trgm on public.profiles using gin (display_name gin_trgm_ops);

-- updated_at trigger
create or replace function public.handle_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
