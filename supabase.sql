create table if not exists public.bookings (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users (id) on delete cascade,
    location text not null,
    address text not null,
    type text not null,
    date date not null,
    time time without time zone not null,
    duration integer not null check (duration between 1 and 24),
    price integer not null check (price >= 0),
    status text not null default 'Confirmed',
    created_at timestamptz not null default now()
);

alter table public.bookings enable row level security;

drop policy if exists "Users can view their own bookings" on public.bookings;
create policy "Users can view their own bookings"
    on public.bookings for select
    to authenticated
    using (auth.uid() = user_id);

drop policy if exists "Users can create their own bookings" on public.bookings;
create policy "Users can create their own bookings"
    on public.bookings for insert
    to authenticated
    with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own bookings" on public.bookings;
create policy "Users can delete their own bookings"
    on public.bookings for delete
    to authenticated
    using (auth.uid() = user_id);

grant select, insert, delete on public.bookings to authenticated;
revoke all on public.bookings from anon;
