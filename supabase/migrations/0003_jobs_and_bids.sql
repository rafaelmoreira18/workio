-- Job post status
create type job_status as enum ('open', 'awarded', 'in_progress', 'completed', 'cancelled');
create type bid_status as enum ('pending', 'accepted', 'declined', 'withdrawn', 'countered');
create type budget_type as enum ('fixed', 'hourly', 'negotiable');

-- Job posts
create table public.job_posts (
  id              uuid primary key default uuid_generate_v4(),
  client_id       uuid not null references public.profiles(id) on delete cascade,
  category        service_category not null,
  title           text not null,
  description     text,
  budget_type     budget_type not null default 'negotiable',
  budget_min      numeric(10,2) check (budget_min >= 0),
  budget_max      numeric(10,2) check (budget_max >= budget_min),
  location        geometry(Point, 4326),
  location_text   text,
  desired_date    date,
  status          job_status not null default 'open',
  expires_at      timestamptz not null default (now() + interval '30 days'),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index job_posts_client_id on public.job_posts(client_id);
create index job_posts_status on public.job_posts(status);
create index job_posts_category on public.job_posts(category);
create index job_posts_location_gist on public.job_posts using gist (location);
create index job_posts_expires_at on public.job_posts(expires_at);

create trigger job_posts_updated_at
  before update on public.job_posts
  for each row execute function public.handle_updated_at();

-- Job attachments
create table public.job_attachments (
  id          uuid primary key default uuid_generate_v4(),
  job_post_id uuid not null references public.job_posts(id) on delete cascade,
  storage_path text not null,
  url         text not null,
  created_at  timestamptz not null default now()
);

-- Bids
create table public.bids (
  id                  uuid primary key default uuid_generate_v4(),
  job_post_id         uuid not null references public.job_posts(id) on delete cascade,
  contractor_id       uuid not null references public.profiles(id) on delete cascade,
  proposed_price      numeric(10,2) not null check (proposed_price >= 0),
  pricing_type        pricing_type not null default 'fixed',
  message             text,
  estimated_days      integer check (estimated_days > 0),
  status              bid_status not null default 'pending',
  counter_amount      numeric(10,2),
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  unique (job_post_id, contractor_id)
);

create index bids_job_post_id on public.bids(job_post_id);
create index bids_contractor_id on public.bids(contractor_id);
create index bids_status on public.bids(status);

create trigger bids_updated_at
  before update on public.bids
  for each row execute function public.handle_updated_at();
