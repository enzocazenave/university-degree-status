import { subjects, STATUS } from '../lib/subjects'
import styles from '../styles/components/Plan.module.css'

export const Plan = () => {
	return (
		<section className={styles.section} aria-labelledby="plan-title">
			<h2 id="plan-title" className="section-title">Plan de estudios</h2>

			<ol className={styles.list}>
				{subjects.map((s) => (
					<li key={s.number} className={styles.row} data-status={s.status}>
						<span className={styles.number}>{String(s.number).padStart(2, '0')}</span>
						<span className={styles.name}>{s.name}</span>
						<span className={styles.meta}>
							{s.status === 'aprobada' ? (
								<>
									{s.promote && <span className={styles.tag}>Promoción</span>}
									<span className={styles.grade}>{s.degree}</span>
								</>
							) : (
								<span className={styles.status}>
									<span className={styles.swatch} data-status={s.status} />
									{STATUS[s.status].label}
								</span>
							)}
						</span>
					</li>
				))}
			</ol>
		</section>
	)
}
