-- SOP-6: tabla goals. PENDIENTE DE REVISIÓN — no se ha corrido. Requiere
-- permisos de owner/service_role, no la anon key. Correr en el SQL Editor
-- de Supabase (mismo flujo que las migraciones de SOP-5) después de revisar.
--
-- Decisiones que tomé al proponer este DDL, para que las confirmes o las
-- ajustes antes de correrlo (detalle completo en la respuesta del chat):
--
-- 1. Agregué `archived boolean` aunque no estaba en la lista de columnas que
--    pediste — sin ella no hay forma de implementar "Archivar reversible"
--    (punto 5 de tu instrucción) sin pisar el campo `status`, que ya tiene
--    su propio significado (planning/active/paused/completed). Mismo patrón
--    que `identities.archived`.
-- 2. `life_bucket_id` lo puse NOT NULL: el PRD dice "vinculadas
--    obligatoriamente a una identidad y a un bucket" — tu lista de columnas
--    solo marcó identity_id como obligatoria explícitamente, pero el PRD
--    aplica la misma regla a bucket. Si prefieres bucket opcional (como
--    quedó identities.bucket_id, que si es nullable), dímelo y lo ajusto.
-- 3. Ni identity_id ni life_bucket_id tienen `on delete cascade`: si se
--    borra una identidad o bucket con metas vinculadas, Postgres bloquea el
--    borrado (comportamiento default). Es intencional — mismo principio que
--    ya usa `deleteIdentity()` en la app (bloquea si hay metas vinculadas,
--    nunca borra en cascada silenciosamente).
-- 4. `updated_at` no tiene trigger de Postgres — lo actualiza la app en cada
--    UPDATE (ver `updateGoal()` en goals.ts), igual de simple que el resto
--    del esquema, que no usa triggers en ninguna otra tabla.
-- 5. `status` es `text` + check constraint, no un enum nativo de Postgres —
--    mismo patrón que `identities.status`, más fácil de ajustar a futuro.

create table if not exists public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  identity_id uuid not null references public.identities(id),
  life_bucket_id uuid not null references public.life_buckets(id),
  title text not null,
  description text not null default '',
  status text not null default 'planning'
    check (status in ('planning', 'active', 'paused', 'completed')),
  timeline_start date,
  timeline_end date,
  archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.goals enable row level security;

create policy "goals_select_own" on public.goals
  for select using (auth.uid() = user_id);
create policy "goals_insert_own" on public.goals
  for insert with check (auth.uid() = user_id);
create policy "goals_update_own" on public.goals
  for update using (auth.uid() = user_id);
create policy "goals_delete_own" on public.goals
  for delete using (auth.uid() = user_id);

-- Verificación: debe devolver 0 filas (constraint ya lo impediría, esto es
-- solo doble chequeo tras correr la migración).
select id, title, status
from public.goals
where status not in ('planning', 'active', 'paused', 'completed');
