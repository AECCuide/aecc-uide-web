'use client';

import { useState } from 'react';
import { useGrup, TeamData, ParticipantData } from '@/modules/sheets/usegrup';
import { TOURNAMENT } from '@/modules/cuarenta/config/tournament';
import { TeamDetailsModal } from './TeamDetailsModal';

/**
 * Listado de equipos inscritos.
 *
 * Dos columnas: a la izquierda el titulo, la fecha del evento y la modalidad;
 * a la derecha la lista de equipos separada por lineas finas. Mismas
 * constantes tipograficas que la portada del torneo, asi las dos paginas se
 * leen como la misma pieza.
 */

const DISPLAY = 'font-[family-name:var(--font-display)]';
const HAIRLINE = 'text-[0.62rem] uppercase tracking-[0.22em]';

// Esta pagina es publica: cualquiera con el link ve lo que haya en la lista.
// En false, los celulares desaparecen y quedan solo nombre y curso.
const MOSTRAR_TELEFONOS = true;

function ParticipantLine({ participant }: { participant: ParticipantData }) {
	return (
		<span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
			<span className="text-(--text-color)">{participant.name}</span>
			<span className={`${HAIRLINE} text-(--text-color-secondary)`}>
				{participant.course}
			</span>
			{MOSTRAR_TELEFONOS && (
				<span className="font-mono text-xs text-(--text-color-secondary)">
					{participant.phone}
				</span>
			)}
		</span>
	);
}

function TeamsViewPage() {
	const { teams, loading, error } = useGrup();
	const [selectedTeam, setSelectedTeam] = useState<TeamData | null>(null);

	return (
		<section className="mx-auto w-full max-w-6xl text-(--text-color)">
			<div className="grid gap-10 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-16">
				{/* ---------- Columna izquierda ---------- */}
				<div className="flex flex-col">
					<span
						className={`${HAIRLINE} self-start border border-(--text-color)/30 px-2.5 py-1.5 text-(--text-color-secondary)`}
					>
						Inscritos
					</span>

					<h2
						className={`${DISPLAY} mt-6 text-[clamp(2rem,5vw,3.25rem)] leading-[0.95] tracking-tight`}
					>
						Grupos
						<br />
						confirmados.
					</h2>

					{/* La fecha ocupa el lugar del numero grande de la referencia. */}
					<p
						className={`${DISPLAY} mt-auto pt-12 text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.9] tracking-tight`}
					>
						{TOURNAMENT.dateLabel}
					</p>

					{/* Modalidad. */}
					<div className="mt-5 max-w-[27rem] text-sm leading-relaxed">
						<p>
							<span className={`${HAIRLINE} text-(--text-color-secondary)`}>
								Modalidad:
							</span>{' '}
							Juego en parejas (2 personas por equipo)
						</p>
						<p>
							{TOURNAMENT.teamsPerTable} parejas por partida ·{' '}
							{TOURNAMENT.playersPerTable} jugadores por mesa
						</p>
						<p>{TOURNAMENT.decksPerTable} baraja de cartas asignada por mesa</p>
					</div>
				</div>

				{/* ---------- Columna derecha: la lista ---------- */}
				<div>
					{loading && (
						<p className={`${HAIRLINE} text-(--text-color-secondary)`}>
							Cargando equipos…
						</p>
					)}

					{error && !loading && (
						<p className="text-sm text-(--text-color-error)">{error}</p>
					)}

					{!loading && !error && teams.length === 0 && (
						<div className="border-t border-(--text-color)/15 py-10">
							<p className={`${HAIRLINE} text-(--text-color-secondary)`}>
								Todavia no hay equipos inscritos
							</p>
							<p className="mt-2 text-sm text-(--text-color-secondary)">
								Los equipos aparecen aca apenas completan el formulario.
							</p>
						</div>
					)}

					{!loading && !error && teams.length > 0 && (
						<ul>
							{teams.map((team, index) => (
								<li
									key={team.id}
									className="border-t border-(--text-color)/15 last:border-b"
								>
									<button
										type="button"
										onClick={() => {
											setSelectedTeam(team);
										}}
										className="group flex w-full items-start gap-4 py-5 text-left transition-colors hover:bg-(--text-color)/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--text-color)/40 sm:gap-6"
									>
										<span
											className={`${HAIRLINE} mt-2 w-6 shrink-0 text-(--text-color-secondary)`}
										>
											{String(index + 1).padStart(2, '0')}
										</span>

										<span className="min-w-0 flex-1">
											<span
												className={`${DISPLAY} block text-xl leading-tight tracking-tight sm:text-2xl`}
											>
												{team.teamName}
											</span>
											<span className="mt-2 block space-y-1 text-sm">
												<ParticipantLine
													participant={team.participants.participant1}
												/>
												<ParticipantLine
													participant={team.participants.participant2}
												/>
											</span>
										</span>

										<span
											className={`${HAIRLINE} mt-2 hidden shrink-0 text-(--text-color-secondary) sm:block`}
										>
											{team.participants.participant1.carrera}
										</span>
									</button>
								</li>
							))}
						</ul>
					)}
				</div>
			</div>

			{selectedTeam && (
				<TeamDetailsModal
					team={selectedTeam}
					onClose={() => {
						setSelectedTeam(null);
					}}
				/>
			)}
		</section>
	);
}

export default TeamsViewPage;
