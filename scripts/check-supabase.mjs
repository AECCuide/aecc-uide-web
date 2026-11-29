/**
 * Valida de punta a punta que el formulario puede escribir en Supabase.
 *
 *   node scripts/check-supabase.mjs
 *
 * Corre con la misma llave publica que usa el navegador, asi que lo que pase
 * aca es exactamente lo que le va a pasar a un estudiante que se inscriba.
 *
 * Hace tres cosas:
 *   1. LEE  -> confirma que la tabla existe y que la llave sirve.
 *   2. ESCRIBE -> inserta una fila de prueba (lo que hace el form).
 *   3. LIMPIA -> intenta borrar esa fila de prueba.
 */

import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const TABLE = 'cuarenta_registrations';
const MARCA = `__PRUEBA_CONEXION_${Date.now().toString()}`;

function cargarEnv(ruta = '.env') {
	const env = {};
	let texto;
	try {
		texto = readFileSync(ruta, 'utf8');
	} catch {
		return env;
	}
	for (const linea of texto.split('\n')) {
		const limpia = linea.trim();
		if (!limpia || limpia.startsWith('#')) continue;
		const i = limpia.indexOf('=');
		if (i === -1) continue;
		env[limpia.slice(0, i).trim()] = limpia
			.slice(i + 1)
			.trim()
			.replace(/^["']|["']$/g, '');
	}
	return env;
}

const env = { ...cargarEnv(), ...process.env };
const url = env.NEXT_PUBLIC_SUPABASE_URL;
const key =
	env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key) {
	console.error('✗ Falta NEXT_PUBLIC_SUPABASE_URL o la llave publica en .env');
	process.exit(1);
}

console.log(`Proyecto : ${url}`);
console.log(`Llave    : ${key.slice(0, 18)}... (${String(key.length)} chars)`);
console.log(`Tabla    : ${TABLE}\n`);

const supabase = createClient(url, key);

// --- 1. LECTURA -------------------------------------------------------------
const { count, error: errorLectura } = await supabase
	.from(TABLE)
	.select('*', { count: 'exact', head: true });

if (errorLectura) {
	console.error(`✗ LECTURA fallo: ${errorLectura.message}`);
	console.error(
		'  Suele ser: la tabla no existe, la llave es de otro proyecto, o falta\n' +
			'  una policy de SELECT para el rol anon.'
	);
	process.exit(1);
}
console.log(`✓ LECTURA ok — hay ${String(count ?? 0)} inscripciones en la tabla`);

// --- 2. ESCRITURA -----------------------------------------------------------
const filaPrueba = {
	team_name: MARCA.slice(0, 12),
	participant1_name: 'Prueba Uno',
	participant1_course: '1ro A',
	participant1_phone: '0000000000',
	participant2_name: 'Prueba Dos',
	participant2_course: '1ro A',
	participant2_phone: '0000000000',
	carrera: 'Sistemas',
	payment_method: 'Efectivo',
	turno: 'manana',
};

const { data: insertado, error: errorEscritura } = await supabase
	.from(TABLE)
	.insert(filaPrueba)
	.select();

if (errorEscritura) {
	console.error(`✗ ESCRITURA fallo: ${errorEscritura.message}`);
	console.error(
		'  El formulario NO va a poder registrar equipos. Revisa que exista una\n' +
			'  policy de INSERT para el rol anon en la tabla, y que el check de\n' +
			"  `turno` acepte 'manana' / 'tarde'."
	);
	process.exit(1);
}
console.log('✓ ESCRITURA ok — el formulario puede registrar equipos');

// --- 3. LIMPIEZA ------------------------------------------------------------
const idPrueba = insertado?.[0]?.id;
const { error: errorBorrado } = await supabase
	.from(TABLE)
	.delete()
	.eq('team_name', filaPrueba.team_name);

if (errorBorrado || idPrueba === undefined) {
	console.log(
		`\n⚠ No se pudo borrar la fila de prueba (${errorBorrado?.message ?? 'sin id'}).`
	);
	console.log(
		`  Borrala a mano en el dashboard: team_name = ${filaPrueba.team_name}`
	);
	console.log('  (es lo normal: la anon key casi nunca tiene permiso de DELETE)');
} else {
	console.log('✓ LIMPIEZA ok — fila de prueba eliminada');
}

const { count: final } = await supabase
	.from(TABLE)
	.select('*', { count: 'exact', head: true });
console.log(`\nQuedan ${String(final ?? 0)} filas. Listo para abrir inscripciones.`);
