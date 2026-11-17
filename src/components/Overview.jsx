import { useState } from 'react'
import { subjects, summary, STATUS, STATUS_ORDER } from '../lib/subjects'
import styles from '../styles/components/Overview.module.css'

const describe = (s) => {
	const status = STATUS[s.status].label
	if (s.status === 'aprobada') return `${status}${s.promote ? ' por promoción' : ''} · ${s.degree}`
	return status
}

export const Overview = () => {
	const [active, setActive] = useState(null)

	return (
		<header className={styles.overview}>
			<p className={styles.eyebrow}>Ingeniería en Informática</p>

			<h1 className={styles.hero}>
				<span className={styles.heroValue}>{summary.approved}</span>
				<span className={styles.heroTotal}>/{summary.total}</span>
			</h1>
			<p className={styles.caption}>
				materias aprobadas · {summary.percentage}% de la carrera
			</p>

			<ol
				className={styles.strip}
				aria-label="Materias en orden del plan de estudios"
				onMouseLeave={() => setActive(null)}
			>
				{subjects.map((s) => (
					<li key={s.number} className={styles.cellItem}>
						<button
							type="button"
							className={styles.cell}
							data-status={s.status}
							data-dim={active !== null && active.number !== s.number ? '' : undefined}
							aria-label={`${s.number}. ${s.name}: ${describe(s)}`}
							onMouseEnter={() => setActive(s)}
							onFocus={() => setActive(s)}
							onClick={() => setActive(s)}
							onBlur={() => setActive(null)}
						/>
					</li>
				))}
			</ol>

			<p className={styles.readout} aria-hidden="true">
				{active ? (
					<>
						<span className={styles.readoutNumber}>{String(active.number).padStart(2, '0')}</span>
						<span className={styles.readoutName}>{active.name}</span>
						<span className={styles.readoutMeta}>{describe(active)}</span>
					</>
				) : (
					<span className={styles.readoutHint}>Cada barra es una materia, en orden del plan</span>
				)}
			</p>

			<ul className={styles.legend}>
				{STATUS_ORDER.map((status) => (
					<li key={status} className={styles.legendItem}>
						<span className={styles.swatch} data-status={status} />
						<span>{STATUS[status].label}</span>
						<span className={styles.legendCount}>{summary.counts[status]}</span>
					</li>
				))}
			</ul>
		</header>
	)
}
