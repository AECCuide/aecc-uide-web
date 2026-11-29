export interface EventActivity {
	id: string;
	dateStr: string;
	dayOfWeek: string;
	time: string;
	title: string;
	location: string;
	guests: string;
	image: string;
	status: 'proximos' | 'pasados';
}

// Imagen temporal mientras se suben las portadas reales de cada evento.
// Reemplazar `image` entrada por entrada con la foto del post de Instagram.
// Ojo: si las URLs apuntan al CDN de Instagram hay que agregar ese hostname
// a `images.remotePatterns` en next.config.ts, si no next/image las rechaza.
const PLACEHOLDER = '/og-aecc.png';

// Fuente: https://www.instagram.com/aecc_uide/
//
// Las fechas marcadas APROX salen del "hace N semanas" del post, no de una
// fecha publicada: sirven para ordenar, conviene corregirlas a mano.
// Las que dicen 'Por confirmar' es porque el post no traia fecha.
export const eventsData: EventActivity[] = [
	{
		id: 'evento-4',
		dateStr: '08 Noviembre 2026',
		dayOfWeek: 'Martes',
		time: 'Por definir',
		title: 'Cuarenta',
		location: 'UIDE',
		guests: 'Por confirmar',
		image: PLACEHOLDER,
		status: 'proximos',
	},
	{
		id: 'lo-que-no-esta-en-el-silabo',
		dateStr: '22 nov 2026', // APROX (post de hace 1 semana)
		dayOfWeek: 'domingo',
		time: 'Por definir',
		title: 'Lo que no está en el sílabo: comunidades tech y networking',
		location: 'UIDE - Universidad Internacional del Ecuador',
		guests: 'Martín Ruiz (@martinruizn)',
		image: PLACEHOLDER,
		status: 'pasados',
	},
	{
		id: 'aws-community-day-ec-2026',
		dateStr: 'Por confirmar',
		dayOfWeek: '',
		time: 'Por definir',
		title: 'AWS Community Day Ecuador 2026',
		location: 'Ecuador',
		guests: 'AWS Student Builder Group UIDE (staff y asistentes)',
		image: PLACEHOLDER,
		status: 'pasados',
	},
	{
		id: 'carrera-sin-fronteras',
		dateStr: '6 oct 2026',
		dayOfWeek: 'martes',
		time: '14:00',
		title: 'Tu carrera no tiene fronteras',
		location: 'UIDE - Campus Galo Plaza',
		guests: 'Sin invitados',
		image: PLACEHOLDER,
		status: 'pasados',
	},
	{
		id: 'ieeextreme',
		dateStr: 'Por confirmar',
		dayOfWeek: '',
		time: 'Por definir',
		title: 'IEEExtreme: competencia mundial de programación',
		location: 'UIDE - Universidad Internacional del Ecuador',
		guests: 'Estudiantes representantes de la UIDE',
		image: PLACEHOLDER,
		status: 'pasados',
	},
	{
		id: 'aws-de-estudiante-a-builder',
		dateStr: '21 sep 2026',
		dayOfWeek: 'lunes',
		time: '14:30',
		title: 'De Estudiante a Builder: tu camino en la nube',
		location: 'UIDE - Auditorio Galo Plaza',
		guests: 'AWS Student Builder Group UIDE',
		image: PLACEHOLDER,
		status: 'pasados',
	},
	{
		id: 'dia-del-programador',
		dateStr: '13 sep 2026',
		dayOfWeek: 'domingo',
		time: 'Todo el día',
		title: 'Día del Programador',
		location: 'UIDE - Universidad Internacional del Ecuador',
		guests: 'Sin invitados',
		image: PLACEHOLDER,
		status: 'pasados',
	},
	{
		id: 'novatada-2026',
		dateStr: 'Por confirmar',
		dayOfWeek: '',
		time: 'Por definir',
		title: 'Novatada 2026: bienvenida a primer semestre',
		location: 'UIDE - Universidad Internacional del Ecuador',
		guests: 'Asociaciones de la UIDE',
		image: PLACEHOLDER,
		status: 'pasados',
	},
	{
		id: 'deviathon-2026',
		dateStr: 'may 2026', // APROX (post de hace 26 semanas)
		dayOfWeek: '',
		time: 'Por definir',
		title: 'DevIAthon 2026: segundo lugar en categoría CoopTech',
		location: 'Ecuador',
		guests:
			'Oscar Lara, Juan Moromenacho, Emilio Cuenca, Arthur Beltrán, David Proaño',
		image: PLACEHOLDER,
		status: 'pasados',
	},
	{
		id: 'ctf-v-sandbox',
		dateStr: 'Por confirmar',
		dayOfWeek: '',
		time: 'Por definir',
		title: 'Capture The Flag — V-Sandbox, segunda edición',
		location: 'V-Sandbox Community',
		guests: 'IEEE UIDE (@ieee_uide)',
		image: PLACEHOLDER,
		status: 'pasados',
	},
	{
		id: 'sorteo-devfest-quito-2026',
		dateStr: 'Por confirmar',
		dayOfWeek: '',
		time: 'Por definir',
		title: 'Sorteo de una entrada al DevFest Quito 2026',
		location: 'Instagram · @aecc_uide y @gdgquito',
		guests: 'GDG Quito',
		image: PLACEHOLDER,
		status: 'pasados',
	},
	{
		id: 'charla-ola-bini',
		dateStr: 'Por confirmar',
		dayOfWeek: '',
		time: 'Por definir',
		title: 'Charla de ciberseguridad con Ola Bini',
		location: 'UIDE - Universidad Internacional del Ecuador',
		guests: 'Ola Bini · Seguridad Digital EC (@seguridaddigitalec)',
		image: PLACEHOLDER,
		status: 'pasados',
	},
	{
		id: 'evento-1',
		dateStr: '2 dic 2025',
		dayOfWeek: 'martes',
		time: '9:00',
		title: 'TORNEO DE CUARENTA',
		location: 'UIDE - Universidad Internacional del Ecuador',
		guests: 'Sin invitados',
		image:
			'https://i.pinimg.com/736x/94/e4/5d/94e45d12c714cd677f6d1d89f44b0b46.jpg',
		status: 'pasados',
	},
	{
		id: 'evento-2',
		dateStr: '7 nov 2025',
		dayOfWeek: 'viernes',
		time: '9:00',
		title: 'Primera flag: Introducción a CTFs',
		location: 'UIDE - Universidad Internacional del Ecuador',
		guests: 'Sin invitados',
		image:
			'https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=1,background=white,quality=75,width=400,height=400/event-covers/pl/e8d9aa98-8e47-4488-9d3e-fdd2c64a6f1b.webp',
		status: 'pasados',
	},
	{
		id: 'evento-3',
		dateStr: '28 oct 2025',
		dayOfWeek: 'martes',
		time: '16:00 - 17:00',
		title: 'Bug Bounty y Pentest Dos mundos, una misma misión!',
		location: 'UIDE - Universidad Internacional del Ecuador',
		guests: 'Sin invitados',
		image:
			'https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=1,background=white,quality=75,width=400,height=400/event-covers/oj/f7ff2b6f-5d7e-43af-9d14-8223a0c7ed85.jpg',
		status: 'pasados',
	},
];
