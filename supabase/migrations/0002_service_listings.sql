-- Service categories enum
create type service_category as enum (
  'house_cleaning',
  'painting',
  'construction_masonry',
  'plumbing',
  'electrical',
  'carpentry',
  'landscaping',
  'moving_help',
  'handyman',
  'hvac',
  'pest_control',
  'home_renovation',
  'freelance_remote',
  'other'
);

-- Service listings
create table public.service_listings (
  id                    uuid primary key default uuid_generate_v4(),
  contractor_id         uuid not null references public.profiles(id) on delete cascade,
  category              service_category not null,
  title                 text not null,
  description           text,
  pricing_type          pricing_type not null,
  price_min             numeric(10,2) not null check (price_min >= 0),
  price_max             numeric(10,2) check (price_max >= price_min),
  service_area_km       integer not null default 25 check (service_area_km > 0),
  is_available          boolean not null default true,
  is_sponsored          boolean not null default false,
  avg_rating            numeric(3,2) check (avg_rating between 1 and 5),
  completed_jobs_count  integer not null default 0,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);

create index service_listings_contractor_id on public.service_listings(contractor_id);
create index service_listings_category on public.service_listings(category);
create index service_listings_is_available on public.service_listings(is_available) where is_available = true;

create trigger service_listings_updated_at
  before update on public.service_listings
  for each row execute function public.handle_updated_at();

-- Portfolio photos
create table public.portfolio_photos (
  id                uuid primary key default uuid_generate_v4(),
  contractor_id     uuid not null references public.profiles(id) on delete cascade,
  listing_id        uuid references public.service_listings(id) on delete set null,
  storage_path      text not null,
  url               text not null,
  caption           text,
  display_order     smallint not null default 0,
  created_at        timestamptz not null default now()
);

create index portfolio_photos_contractor_id on public.portfolio_photos(contractor_id);

-- Certifications
create table public.certifications (
  id              uuid primary key default uuid_generate_v4(),
  contractor_id   uuid not null references public.profiles(id) on delete cascade,
  title           text not null,
  issuer          text,
  issued_at       date,
  expires_at      date,
  document_url    text,
  created_at      timestamptz not null default now()
);

create index certifications_contractor_id on public.certifications(contractor_id);

-- Completeness score trigger
create or replace function public.update_completeness_score()
returns trigger language plpgsql as $$
declare
  score smallint := 0;
begin
  if new.display_name is not null and length(new.display_name) > 0 then score := score + 10; end if;
  if new.avatar_url is not null then score := score + 15; end if;
  if new.bio is not null and length(new.bio) > 20 then score := score + 15; end if;
  if new.location is not null then score := score + 20; end if;
  if new.onboarding_completed then score := score + 20; end if;
  if new.stripe_account_id is not null then score := score + 20; end if;
  new.completeness_score := score;
  return new;
end;
$$;

create trigger profiles_completeness_score
  before insert or update on public.profiles
  for each row execute function public.update_completeness_score();
