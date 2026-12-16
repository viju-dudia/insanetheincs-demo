begin;
create table public.training_profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 revision integer not null check (revision > 0),
 payload jsonb not null check (jsonb_typeof(payload) = 'object')
);
alter table public.training_profiles enable row level security;
revoke all on public.training_profiles from anon, authenticated;
grant select, insert, update on public.training_profiles to authenticated;
create policy own_profile on public.training_profiles for all to authenticated
 using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
commit;
