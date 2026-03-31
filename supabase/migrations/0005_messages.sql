-- Message status
create type message_status as enum ('sent', 'delivered', 'read');

-- Conversations (participant_a < participant_b to prevent duplicates)
create table public.conversations (
  id                uuid primary key default uuid_generate_v4(),
  participant_a     uuid not null references public.profiles(id) on delete cascade,
  participant_b     uuid not null references public.profiles(id) on delete cascade,
  booking_id        uuid references public.bookings(id) on delete set null,
  last_message_at   timestamptz not null default now(),
  created_at        timestamptz not null default now(),
  -- Ensure participant_a < participant_b (UUIDs as text) to prevent duplicates
  constraint conversations_ordered_participants check (participant_a < participant_b),
  constraint conversations_unique_pair unique (participant_a, participant_b)
);

create index conversations_participant_a on public.conversations(participant_a);
create index conversations_participant_b on public.conversations(participant_b);
create index conversations_last_message_at on public.conversations(last_message_at desc);

-- Messages
create table public.messages (
  id                uuid primary key default uuid_generate_v4(),
  conversation_id   uuid not null references public.conversations(id) on delete cascade,
  sender_id         uuid not null references public.profiles(id) on delete cascade,
  content           text not null,
  image_url         text,
  status            message_status not null default 'sent',
  created_at        timestamptz not null default now()
);

create index messages_conversation_id on public.messages(conversation_id);
create index messages_created_at on public.messages(created_at desc);

-- Update conversation's last_message_at on new message
create or replace function public.update_conversation_last_message()
returns trigger language plpgsql as $$
begin
  update public.conversations
  set last_message_at = new.created_at
  where id = new.conversation_id;
  return new;
end;
$$;

create trigger messages_update_conversation
  after insert on public.messages
  for each row execute function public.update_conversation_last_message();
