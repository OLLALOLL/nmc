create table if not exists public.stats (
  id int primary key default 1,
  korstnad_count int not null default 0,
  potsepatood_count int not null default 0,
  updated_at timestamptz not null default now(),
  constraint single_row check (id = 1)
);

insert into public.stats (id) values (1)
on conflict (id) do nothing;

alter table public.stats enable row level security;

drop policy if exists "Public can read stats" on public.stats;
create policy "Public can read stats"
on public.stats for select
to anon, authenticated
using (true);

drop policy if exists "Authenticated can update stats" on public.stats;
create policy "Authenticated can update stats"
on public.stats for update
to authenticated
using (true)
with check (true);

drop policy if exists "Authenticated can insert works" on public.works;
create policy "Authenticated can insert works"
on public.works for insert
to authenticated
with check (true);

drop policy if exists "Authenticated can upload work images" on storage.objects;
create policy "Authenticated can upload work images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'works-images');
