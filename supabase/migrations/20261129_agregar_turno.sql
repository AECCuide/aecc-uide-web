-- ============================================================================
-- Arreglo: falta la columna `turno` en cuarenta_registrations
--
-- Sintoma: el formulario devuelve 400 con
--   "Could not find the 'turno' column of 'cuarenta_registrations'
--    in the schema cache"
--
-- Causa: el PASO 4 de 20261127_turno_y_historico.sql no se corrio.
--
-- Proyecto: ezgzzsxzdfhddxhtfzqv  (SQL Editor)
-- ============================================================================


-- ----------------------------------------------------------------------------
-- PASO 0. Ver que columnas existen HOY.
--
-- Comparalas con lo que inserta registrationService.ts:
--   team_name, participant1_name, participant1_course, participant1_phone,
--   participant2_name, participant2_course, participant2_phone,
--   carrera, payment_method, turno
--
-- PostgREST reporta una columna faltante por vez, asi que si falta otra
-- aparece aca y la arreglamos de una sola pasada.
-- ----------------------------------------------------------------------------
select column_name, data_type, is_nullable
from information_schema.columns
where table_schema = 'public'
	and table_name = 'cuarenta_registrations'
order by ordinal_position;


-- ----------------------------------------------------------------------------
-- PASO 1. Crear la columna y su validacion.
--
-- Los valores validos son los mismos ids de
-- src/modules/cuarenta/config/tournament.ts: 'manana' y 'tarde', sin ñ.
-- ----------------------------------------------------------------------------
alter table public.cuarenta_registrations
	add column if not exists turno text;

alter table public.cuarenta_registrations
	drop constraint if exists cuarenta_registrations_turno_check;

alter table public.cuarenta_registrations
	add constraint cuarenta_registrations_turno_check
	check (turno in ('manana', 'tarde'));

-- Filtrar por turno es lo que mas hace el dashboard.
create index if not exists cuarenta_registrations_turno_idx
	on public.cuarenta_registrations (turno);

-- La tabla quedo vacia tras el vaciado, asi que ya se puede exigir el turno:
-- ninguna fila vieja sin turno bloquea este cambio.
alter table public.cuarenta_registrations
	alter column turno set not null;


-- ----------------------------------------------------------------------------
-- PASO 2. Refrescar el cache de esquema de PostgREST.
--
-- Es el "schema cache" que menciona el error. Supabase suele refrescarlo solo
-- despues de un DDL, pero esto lo fuerza al instante.
-- ----------------------------------------------------------------------------
notify pgrst, 'reload schema';


-- ----------------------------------------------------------------------------
-- PASO 3. Verificar. Tiene que aparecer `turno | text | NO`.
-- ----------------------------------------------------------------------------
select column_name, data_type, is_nullable
from information_schema.columns
where table_schema = 'public'
	and table_name = 'cuarenta_registrations'
	and column_name = 'turno';
