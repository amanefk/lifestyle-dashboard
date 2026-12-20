-- Table unique du dashboard : un élément (tâche, note, jour de cycle…) par ligne.
create table public.dash_items (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  id text not null check (char_length(id) between 1 and 100),
  k text not null check (char_length(k) between 1 and 30),
  data jsonb not null check (pg_column_size(data) < 200000),
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

alter table public.dash_items enable row level security;
alter table public.dash_items force row level security;

revoke all on public.dash_items from anon, public;
grant select, insert, update, delete on public.dash_items to authenticated;

-- Chaque compte ne voit et ne modifie que ses propres lignes.
create policy "own rows" on public.dash_items
  as permissive for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- Données de santé : la double authentification (aal2) est toujours exigée.
create policy "mfa obligatoire" on public.dash_items
  as restrictive for all to authenticated
  using ((select auth.jwt()->>'aal') = 'aal2')
  with check ((select auth.jwt()->>'aal') = 'aal2');

create or replace function private.dash_touch() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end $$;
create trigger dash_items_touch before insert or update on public.dash_items
  for each row execute function private.dash_touch();

alter publication supabase_realtime add table public.dash_items;
