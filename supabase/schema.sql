-- Run this once in Supabase: SQL Editor > New query > paste > Run.
create table if not exists public.rsvps (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(btrim(name)) between 1 and 120),
  phone       text not null check (char_length(btrim(phone)) between 7 and 20),
  attending   boolean not null,
  guests      smallint not null default 1 check (guests between 0 and 10),
  wish        text check (wish is null or char_length(wish) <= 1000)
);

-- Already created the table before the phone field existed? Run this instead:
-- alter table public.rsvps add column if not exists phone text;

alter table public.rsvps enable row level security;
revoke all on public.rsvps from anon, authenticated;
grant insert on public.rsvps to anon, authenticated;

-- Guests can only ADD a reply. Nobody can read, edit or delete through the public key.
drop policy if exists "Anyone can submit an RSVP" on public.rsvps;
create policy "Anyone can submit an RSVP" on public.rsvps
  for insert to anon, authenticated with check (true);

-- View replies: Supabase dashboard > Table Editor > rsvps (or the SQL below)
-- select created_at, name, phone, attending, guests, wish from public.rsvps order by created_at desc;
