import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

// Supabase renombro las llaves publicas: las nuevas son `sb_publishable_...`
// y se documentan como PUBLISHABLE_KEY, pero este proyecto venia guardandola
// en ANON_KEY. Se aceptan las dos para que renombrar la variable en el .env
// o en Vercel no tumbe el formulario.
const supabaseKey =
	process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
	process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
	throw new Error(
		'Faltan variables de Supabase: NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (o NEXT_PUBLIC_SUPABASE_ANON_KEY)'
	);
}

export const supabase = createClient(supabaseUrl, supabaseKey);
