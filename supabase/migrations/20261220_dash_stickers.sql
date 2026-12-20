-- Stickers personnels : bucket privé, chaque compte dans son dossier, double authentification exigée.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('dash-stickers', 'dash-stickers', false, 2097152, array['image/png','image/jpeg','image/webp','image/gif'])
on conflict (id) do nothing;

create policy "dash stickers own folder" on storage.objects
  as permissive for all to authenticated
  using (bucket_id = 'dash-stickers' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'dash-stickers' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "dash stickers mfa" on storage.objects
  as restrictive for all to authenticated
  using (bucket_id <> 'dash-stickers' or (select auth.jwt()->>'aal') = 'aal2')
  with check (bucket_id <> 'dash-stickers' or (select auth.jwt()->>'aal') = 'aal2');
