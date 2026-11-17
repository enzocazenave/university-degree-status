import { summary, distribution, formatDecimal } from '../lib/subjects'
import styles from '../styles/components/Grades.module.css'

const max = Math.max(...distribution.map((d) => d.count))

export const Grades = () => {
	return (
		<section className={styles.section} aria-labelledby="grades-title">
			<h2 id="grades-title" className="section-title">Notas</h2>

			<dl className={styles.stats}>
				<div className={styles.stat}>
					<dt>Promedio</dt>
					<dd>{formatDecimal(summary.average)}</dd>
				</div>
				<div className={styles.stat}>
					<dt>Promocionadas</dt>
					<dd>
						{summary.promoted}
						<span className={styles.statOf}> de {summary.approved}</span>
					</dd>
				</div>
				<div className={styles.stat}>
					<dt>Para recibirte</dt>
					<dd>
						{summary.remaining}
						<span className={styles.statOf}> {summary.remaining === 1 ? 'materia' : 'materias'}</span>
					</dd>
				</div>
			</dl>

			<figure className={styles.chart}>
				<figcaption className={styles.chartCaption}>Materias aprobadas por nota</figcaption>
				<ol className={styles.bars}>
					{distribution.map(({ grade, count }) => (
						<li
							key={grade}
							className={styles.barColumn}
							aria-label={`Nota ${grade}: ${count} ${count === 1 ? 'materia' : 'materias'}`}
						>
							<span className={styles.barTrack} aria-hidden="true">
								<span className={styles.barCount}>{count || ''}</span>
								<span className={styles.bar} style={{ height: `calc((100% - 1.5rem) * ${count / max})` }} />
							</span>
							<span className={styles.barGrade} aria-hidden="true">{grade}</span>
						</li>
					))}
				</ol>
			</figure>
		</section>
	)
}
