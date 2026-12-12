alter table public.works add column if not exists sort_order int;

update public.works w
set sort_order = s.rn
from (select id, row_number() over (order by created_at desc) as rn from public.works) s
where w.id = s.id and w.sort_order is null;

grant select on public.works to anon, authenticated;
grant insert, update, delete on public.works to authenticated;

drop policy if exists "Authenticated can update works" on public.works;
create policy "Authenticated can update works"
on public.works for update
to authenticated
using (true)
with check (true);

drop policy if exists "Authenticated can delete works" on public.works;
create policy "Authenticated can delete works"
on public.works for delete
to authenticated
using (true);

drop policy if exists "Authenticated can delete work images" on storage.objects;
create policy "Authenticated can delete work images"
on storage.objects for delete
to authenticated
using (bucket_id = 'works-images');
