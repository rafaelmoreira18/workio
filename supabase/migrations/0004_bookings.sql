-- Booking and milestone statuses
create type booking_status as enum (
  'pending_payment',
  'active',
  'paused',
  'completed',
  'disputed',
  'cancelled'
);

create type milestone_status as enum (
  'pending',
  'in_progress',
  'submitted',
  'approved',
  'paid'
);

-- Bookings
create table public.bookings (
  id                      uuid primary key default uuid_generate_v4(),
  client_id               uuid not null references public.profiles(id),
  contractor_id           uuid not null references public.profiles(id),
  listing_id              uuid references public.service_listings(id) on delete set null,
  bid_id                  uuid references public.bids(id) on delete set null,
  pricing_type            pricing_type not null,
  agreed_price            numeric(10,2) not null check (agreed_price >= 0),
  status                  booking_status not null default 'pending_payment',
  stripe_payment_intent_id text,
  escrow_released_at      timestamptz,
  started_at              timestamptz,
  completed_at            timestamptz,
  created_at              timestamptz not null default now(),
  updated_at              timestamptz not null default now()
);

create index bookings_client_id on public.bookings(client_id);
create index bookings_contractor_id on public.bookings(contractor_id);
create index bookings_status on public.bookings(status);

create trigger bookings_updated_at
  before update on public.bookings
  for each row execute function public.handle_updated_at();

-- Milestones (for milestone pricing_type)
create table public.milestones (
  id                        uuid primary key default uuid_generate_v4(),
  booking_id                uuid not null references public.bookings(id) on delete cascade,
  title                     text not null,
  description               text,
  amount                    numeric(10,2) not null check (amount >= 0),
  display_order             smallint not null default 0,
  status                    milestone_status not null default 'pending',
  stripe_payment_intent_id  text,
  due_date                  date,
  completed_at              timestamptz,
  created_at                timestamptz not null default now(),
  updated_at                timestamptz not null default now()
);

create index milestones_booking_id on public.milestones(booking_id);

create trigger milestones_updated_at
  before update on public.milestones
  for each row execute function public.handle_updated_at();

-- Time entries (for hourly pricing_type)
create table public.time_entries (
  id              uuid primary key default uuid_generate_v4(),
  booking_id      uuid not null references public.bookings(id) on delete cascade,
  started_at      timestamptz not null,
  ended_at        timestamptz,
  hours           numeric(5,2) generated always as (
    extract(epoch from (ended_at - started_at)) / 3600
  ) stored,
  notes           text,
  client_approved boolean not null default false,
  created_at      timestamptz not null default now()
);

create index time_entries_booking_id on public.time_entries(booking_id);
