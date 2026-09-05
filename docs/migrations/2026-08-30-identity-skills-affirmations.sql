-- SOP-5 follow-up: skills/affirmations tables, identity status rename, archived flag.
-- Corre esto en el SQL Editor de Supabase (Dashboard > SQL Editor). Requiere
-- permisos de owner/service_role — no se puede aplicar con la anon key.
--
-- Orden: 1) crear tablas nuevas + RLS, 2) agregar columna `archived`,
-- 3) migrar valores de `status`, 4) verificar que no quedaron huérfanas.

-- 1. Tabla skills ------------------------------------------------------------

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  identity_id uuid not null references public.identities(id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now()
);

alter table public.skills enable row level security;

create policy "skills_select_own" on public.skills
  for select using (auth.uid() = user_id);
create policy "skills_insert_own" on public.skills
  for insert with check (auth.uid() = user_id);
create policy "skills_update_own" on public.skills
  for update using (auth.uid() = user_id);
create policy "skills_delete_own" on public.skills
  for delete using (auth.uid() = user_id);

-- 2. Tabla affirmations -------------------------------------------------------

create table if not exists public.affirmations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  identity_id uuid not null references public.identities(id) on delete cascade,
  text text not null,
  created_at timestamptz not null default now()
);

alter table public.affirmations enable row level security;

create policy "affirmations_select_own" on public.affirmations
  for select using (auth.uid() = user_id);
create policy "affirmations_insert_own" on public.affirmations
  for insert with check (auth.uid() = user_id);
create policy "affirmations_update_own" on public.affirmations
  for update using (auth.uid() = user_id);
create policy "affirmations_delete_own" on public.affirmations
  for delete using (auth.uid() = user_id);

-- 3. Columna archived en identities -------------------------------------------

alter table public.identities
  add column if not exists archived boolean not null default false;

-- 4. Migración de status -------------------------------------------------------
-- Antes: Active / In Development  →  Ahora: Later / Next / Active / Done
-- 'Active' se queda igual. 'In Development' -> 'Next'.

update public.identities
  set status = 'Next'
  where status = 'In Development';

-- Cualquier identidad que antes tuviera status = 'Archived' (el estado viejo
-- usaba 'Archived' como parte del enum de status) pasa a: status = 'Active'
-- (valor neutro, no se pierde info) + archived = true, para no perder el
-- hecho de que estaba archivada.
update public.identities
  set archived = true,
      status = 'Active'
  where status = 'Archived';

-- 5. Verificación: filas huérfanas ---------------------------------------------
-- Debe devolver 0 filas. Cualquier fila aquí tiene un status fuera del set
-- válido y necesita corrección manual antes de seguir.
select id, title, status
from public.identities
where status not in ('Later', 'Next', 'Active', 'Done');
