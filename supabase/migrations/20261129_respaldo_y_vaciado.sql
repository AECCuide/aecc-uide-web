-- ============================================================================
-- Respaldo + vaciado de inscripciones, antes de abrir el formulario
-- Fecha: 2026-11-29
--
-- Proyecto correcto: ezgzzsxzdfhddxhtfzqv  (el que usa .env)
-- Pegalo en el SQL Editor de ESE proyecto y corre bloque por bloque, en orden.
--
-- En Supabase no hay papelera: el PASO 5 borra de verdad.
-- ============================================================================


-- ----------------------------------------------------------------------------
-- PASO 0. Cuantos registros hay hoy. Anota el numero.
-- ----------------------------------------------------------------------------
select count(*) as registros_actuales
from public.cuarenta_registrations;


-- ----------------------------------------------------------------------------
-- PASO 1. Copia de seguridad completa.
--
-- `create table as select *` hereda las columnas que la tabla tenga hoy, asi
-- que no hay riesgo de que falte una. No arrastra claves ni defaults: es un
-- archivo de solo lectura, no una tabla de trabajo.
-- ----------------------------------------------------------------------------
create table if not exists public.cuarenta_backup_20261129 as
select * from public.cuarenta_registrations;

-- Sello de cuando y de que edicion salio esta copia.
alter table public.cuarenta_backup_20261129
	add column if not exists respaldado_en timestamptz default now();

alter table public.cuarenta_backup_20261129
	add column if not exists edicion text;

update public.cuarenta_backup_20261129
set edicion = 'pre-inscripciones-dic-2026'
where edicion is null;


-- ----------------------------------------------------------------------------
-- PASO 2. Cerrar el respaldo.
--
-- Una tabla creada por SQL nace con RLS DESACTIVADO, y en el schema `public`
-- eso significa que la anon key del navegador podria leer nombres y celulares.
-- Aca se activa RLS y NO se crea ninguna politica: solo la service role key
-- (que no vive en el frontend) puede leerla.
-- ----------------------------------------------------------------------------
alter table public.cuarenta_backup_20261129 enable row level security;


-- ----------------------------------------------------------------------------
-- PASO 3. Verificar ANTES de borrar.
--
-- Los dos numeros tienen que ser iguales. Si no lo son, detente aqui.
-- ----------------------------------------------------------------------------
select
	(select count(*) from public.cuarenta_registrations)        as en_tabla_activa,
	(select count(*) from public.cuarenta_backup_20261129)      as en_respaldo;


-- ----------------------------------------------------------------------------
-- PASO 4. Bajar el CSV (respaldo fuera de Supabase).
--
-- Corre este select y usa el boton "Download CSV" del SQL Editor.
-- Guarda el archivo en Docs/backups/ del repo o en tu Drive.
-- ----------------------------------------------------------------------------
select * from public.cuarenta_backup_20261129
order by 1;


-- ============================================================================
-- PASO 5. DESTRUCTIVO. Deja la tabla activa en cero para las inscripciones
-- nuevas. Corre esto SOLO si el PASO 3 dio los dos numeros iguales y ya
-- tenes el CSV descargado.
--
-- `restart identity` reinicia el contador de id, asi la primera inscripcion
-- del formulario nuevo arranca en 1.
-- ============================================================================

-- truncate table public.cuarenta_registrations restart identity;

-- Alternativa si truncate te da error de permisos:
-- delete from public.cuarenta_registrations;


-- ----------------------------------------------------------------------------
-- PASO 6. Confirmar que quedo vacia.
-- ----------------------------------------------------------------------------
-- select count(*) as debe_ser_cero from public.cuarenta_registrations;


-- ----------------------------------------------------------------------------
-- PASO 7. Opcional: ahora que no hay filas viejas sin turno, podes exigirlo.
-- ----------------------------------------------------------------------------
-- alter table public.cuarenta_registrations
-- 	alter column turno set not null;
