-- Reviews (mutual, with deferred visibility)
create table public.reviews (
  id            uuid primary key default uuid_generate_v4(),
  booking_id    uuid not null references public.bookings(id) on delete cascade,
  reviewer_id   uuid not null references public.profiles(id) on delete cascade,
  reviewee_id   uuid not null references public.profiles(id) on delete cascade,
  rating        smallint not null check (rating between 1 and 5),
  body          text check (length(body) <= 1000),
  -- Visible only after both submit OR after 14 days (handled by edge function)
  is_visible    boolean not null default false,
  created_at    timestamptz not null default now(),
  constraint reviews_unique_per_booking_reviewer unique (booking_id, reviewer_id)
);

create index reviews_reviewee_id on public.reviews(reviewee_id);
create index reviews_booking_id on public.reviews(booking_id);
create index reviews_is_visible on public.reviews(is_visible) where is_visible = true;

-- Update avg_rating in profiles when a review becomes visible
create or replace function public.update_avg_rating()
returns trigger language plpgsql as $$
declare
  avg_contractor numeric(3,2);
  avg_client     numeric(3,2);
  total_contractor integer;
  total_client     integer;
begin
  -- Only act when is_visible changes to true
  if new.is_visible = false then
    return new;
  end if;

  -- Determine if reviewee is being reviewed as contractor or client
  -- We need to check the booking to determine roles
  select
    avg(r.rating) filter (where b.contractor_id = r.reviewee_id and r.is_visible),
    count(*) filter (where b.contractor_id = r.reviewee_id and r.is_visible),
    avg(r.rating) filter (where b.client_id = r.reviewee_id and r.is_visible),
    count(*) filter (where b.client_id = r.reviewee_id and r.is_visible)
  into avg_contractor, total_contractor, avg_client, total_client
  from public.reviews r
  join public.bookings b on b.id = r.booking_id
  where r.reviewee_id = new.reviewee_id;

  update public.profiles
  set
    avg_rating_as_contractor = avg_contractor,
    total_reviews_as_contractor = coalesce(total_contractor, 0),
    avg_rating_as_client = avg_client,
    total_reviews_as_client = coalesce(total_client, 0)
  where id = new.reviewee_id;

  return new;
end;
$$;

create trigger reviews_update_avg_rating
  after insert or update of is_visible on public.reviews
  for each row execute function public.update_avg_rating();

-- Make reviews visible when both parties have submitted
create or replace function public.check_mutual_review_visibility()
returns trigger language plpgsql as $$
declare
  both_submitted boolean;
begin
  select count(*) = 2 into both_submitted
  from public.reviews
  where booking_id = new.booking_id;

  if both_submitted then
    update public.reviews
    set is_visible = true
    where booking_id = new.booking_id;
  end if;

  return new;
end;
$$;

create trigger reviews_check_mutual_visibility
  after insert on public.reviews
  for each row execute function public.check_mutual_review_visibility();
