-- ================================================
-- Row Level Security Policies
-- ================================================

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.service_listings enable row level security;
alter table public.portfolio_photos enable row level security;
alter table public.certifications enable row level security;
alter table public.job_posts enable row level security;
alter table public.job_attachments enable row level security;
alter table public.bids enable row level security;
alter table public.bookings enable row level security;
alter table public.milestones enable row level security;
alter table public.time_entries enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.reviews enable row level security;
alter table public.notifications enable row level security;
alter table public.device_tokens enable row level security;
alter table public.notification_settings enable row level security;

-- ---- profiles ----
create policy "Profiles are viewable by everyone"
  on public.profiles for select using (true);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- ---- service_listings ----
create policy "Listings are viewable by everyone"
  on public.service_listings for select using (true);

create policy "Contractors can manage own listings"
  on public.service_listings for all
  using (auth.uid() = contractor_id);

-- ---- portfolio_photos ----
create policy "Portfolio photos are viewable by everyone"
  on public.portfolio_photos for select using (true);

create policy "Contractors can manage own portfolio"
  on public.portfolio_photos for all
  using (auth.uid() = contractor_id);

-- ---- certifications ----
create policy "Certifications are viewable by everyone"
  on public.certifications for select using (true);

create policy "Contractors can manage own certifications"
  on public.certifications for all
  using (auth.uid() = contractor_id);

-- ---- job_posts ----
create policy "Open job posts are viewable by everyone"
  on public.job_posts for select
  using (status = 'open' or auth.uid() = client_id);

create policy "Clients can manage own job posts"
  on public.job_posts for all
  using (auth.uid() = client_id);

-- ---- job_attachments ----
create policy "Job attachments viewable if job is visible"
  on public.job_attachments for select
  using (
    exists (
      select 1 from public.job_posts jp
      where jp.id = job_post_id
        and (jp.status = 'open' or jp.client_id = auth.uid())
    )
  );

create policy "Clients can manage own job attachments"
  on public.job_attachments for all
  using (
    exists (
      select 1 from public.job_posts jp
      where jp.id = job_post_id and jp.client_id = auth.uid()
    )
  );

-- ---- bids ----
create policy "Contractors can see own bids"
  on public.bids for select
  using (auth.uid() = contractor_id);

create policy "Clients can see bids on own jobs"
  on public.bids for select
  using (
    exists (
      select 1 from public.job_posts jp
      where jp.id = job_post_id and jp.client_id = auth.uid()
    )
  );

create policy "Contractors can create bids"
  on public.bids for insert
  with check (auth.uid() = contractor_id);

create policy "Contractors can update own bids"
  on public.bids for update
  using (auth.uid() = contractor_id);

create policy "Clients can update bid status"
  on public.bids for update
  using (
    exists (
      select 1 from public.job_posts jp
      where jp.id = job_post_id and jp.client_id = auth.uid()
    )
  );

-- ---- bookings ----
create policy "Booking participants can view booking"
  on public.bookings for select
  using (auth.uid() = client_id or auth.uid() = contractor_id);

create policy "System creates bookings (via function)"
  on public.bookings for insert
  with check (auth.uid() = client_id);

create policy "Booking participants can update booking"
  on public.bookings for update
  using (auth.uid() = client_id or auth.uid() = contractor_id);

-- ---- milestones ----
create policy "Booking participants can view milestones"
  on public.milestones for select
  using (
    exists (
      select 1 from public.bookings b
      where b.id = booking_id
        and (b.client_id = auth.uid() or b.contractor_id = auth.uid())
    )
  );

create policy "Booking participants can manage milestones"
  on public.milestones for all
  using (
    exists (
      select 1 from public.bookings b
      where b.id = booking_id
        and (b.client_id = auth.uid() or b.contractor_id = auth.uid())
    )
  );

-- ---- time_entries ----
create policy "Booking participants can view time entries"
  on public.time_entries for select
  using (
    exists (
      select 1 from public.bookings b
      where b.id = booking_id
        and (b.client_id = auth.uid() or b.contractor_id = auth.uid())
    )
  );

create policy "Contractors can create time entries"
  on public.time_entries for insert
  with check (
    exists (
      select 1 from public.bookings b
      where b.id = booking_id and b.contractor_id = auth.uid()
    )
  );

create policy "Booking participants can update time entries"
  on public.time_entries for update
  using (
    exists (
      select 1 from public.bookings b
      where b.id = booking_id
        and (b.client_id = auth.uid() or b.contractor_id = auth.uid())
    )
  );

-- ---- conversations ----
create policy "Participants can view own conversations"
  on public.conversations for select
  using (auth.uid() = participant_a or auth.uid() = participant_b);

create policy "Users can create conversations they participate in"
  on public.conversations for insert
  with check (auth.uid() = participant_a or auth.uid() = participant_b);

-- ---- messages ----
create policy "Conversation participants can view messages"
  on public.messages for select
  using (
    exists (
      select 1 from public.conversations c
      where c.id = conversation_id
        and (c.participant_a = auth.uid() or c.participant_b = auth.uid())
    )
  );

create policy "Conversation participants can send messages"
  on public.messages for insert
  with check (
    auth.uid() = sender_id
    and exists (
      select 1 from public.conversations c
      where c.id = conversation_id
        and (c.participant_a = auth.uid() or c.participant_b = auth.uid())
    )
  );

create policy "Senders can update message status"
  on public.messages for update
  using (
    exists (
      select 1 from public.conversations c
      where c.id = conversation_id
        and (c.participant_a = auth.uid() or c.participant_b = auth.uid())
    )
  );

-- ---- reviews ----
create policy "Visible reviews are viewable by everyone"
  on public.reviews for select
  using (is_visible = true or reviewer_id = auth.uid() or reviewee_id = auth.uid());

create policy "Booking participants can create reviews"
  on public.reviews for insert
  with check (
    auth.uid() = reviewer_id
    and exists (
      select 1 from public.bookings b
      where b.id = booking_id
        and (b.client_id = auth.uid() or b.contractor_id = auth.uid())
        and b.status = 'completed'
    )
  );

-- ---- notifications ----
create policy "Users can view own notifications"
  on public.notifications for select
  using (auth.uid() = user_id);

create policy "Users can update own notifications (mark read)"
  on public.notifications for update
  using (auth.uid() = user_id);

-- ---- device_tokens ----
create policy "Users can manage own device tokens"
  on public.device_tokens for all
  using (auth.uid() = user_id);

-- ---- notification_settings ----
create policy "Users can manage own notification settings"
  on public.notification_settings for all
  using (auth.uid() = user_id);
