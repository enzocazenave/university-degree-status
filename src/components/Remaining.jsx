import { subjects, STATUS } from '../lib/subjects'
import styles from '../styles/components/Remaining.module.css'

const GROUPS = ['final', 'cursando', 'pendiente']

export const Remaining = () => {
	return (
		<section className={styles.section} aria-labelledby="remaining-title">
			<h2 id="remaining-title" className="section-title">Lo que falta</h2>

			<div className={styles.groups}>
				{GROUPS.map((status) => {
					const items = subjects.filter((s) => s.status === status)
					if (items.length === 0) return null

					return (
						<div key={status} className={styles.group}>
							<h3 className={styles.groupTitle}>
								<span className={styles.swatch} data-status={status} />
								{STATUS[status].label}
								<span className={styles.groupCount}>{items.length}</span>
							</h3>
							<ul className={styles.list}>
								{items.map((s) => (
									<li key={s.number} className={styles.item}>{s.name}</li>
								))}
							</ul>
						</div>
					)
				})}
			</div>
		</section>
	)
}
