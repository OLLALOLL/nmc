alter table public.works enable row level security;

drop policy if exists "Public can insert works" on public.works;
drop policy if exists "Enable insert for anon" on public.works;

create policy "Public can read works"
on public.works
for select
to anon, authenticated
using (true);

drop policy if exists "Public can upload work images" on storage.objects;

create policy "Public can read work images"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'works-images');
