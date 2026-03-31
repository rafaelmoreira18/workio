-- Notification types
create type notification_type as enum (
  'new_bid',
  'bid_accepted',
  'bid_declined',
  'bid_countered',
  'new_message',
  'booking_started',
  'booking_completed',
  'booking_disputed',
  'payment_released',
  'milestone_approved',
  'review_received',
  'job_expiring'
);

-- Notifications
create table public.notifications (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  type        notification_type not null,
  payload     jsonb not null default '{}',
  is_read     boolean not null default false,
  created_at  timestamptz not null default now()
);

create index notifications_user_id on public.notifications(user_id);
create index notifications_is_read on public.notifications(user_id, is_read) where is_read = false;
create index notifications_created_at on public.notifications(created_at desc);

-- Device tokens for push notifications
create type device_platform as enum ('ios', 'android');

create table public.device_tokens (
  id                uuid primary key default uuid_generate_v4(),
  user_id           uuid not null references public.profiles(id) on delete cascade,
  expo_push_token   text not null,
  platform          device_platform not null,
  created_at        timestamptz not null default now(),
  constraint device_tokens_unique_token unique (expo_push_token)
);

create index device_tokens_user_id on public.device_tokens(user_id);

-- Notification opt-out settings per type
create table public.notification_settings (
  user_id           uuid primary key references public.profiles(id) on delete cascade,
  disabled_types    notification_type[] not null default '{}',
  updated_at        timestamptz not null default now()
);
