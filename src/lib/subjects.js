import data from '../data/data.json'

// degree en data.json:
//  -1  → cursando actualmente
//   0  → todavía no cursada
//  1–3 → cursada, final pendiente
//  4+  → aprobada (promote: true si fue por promoción)
export const STATUS = {
	aprobada: { label: 'Aprobada' },
	final: { label: 'Final pendiente' },
	cursando: { label: 'Cursando' },
	pendiente: { label: 'Por cursar' },
}

export const STATUS_ORDER = ['aprobada', 'final', 'cursando', 'pendiente']

const getStatus = ({ degree }) => {
	if (degree === -1) return 'cursando'
	if (degree === 0) return 'pendiente'
	if (degree >= 4) return 'aprobada'
	return 'final'
}

export const subjects = data.map((subject, index) => ({
	...subject,
	number: index + 1,
	status: getStatus(subject),
}))

const approved = subjects.filter((s) => s.status === 'aprobada')

const countBy = (status) => subjects.filter((s) => s.status === status).length

export const summary = {
	total: subjects.length,
	approved: approved.length,
	promoted: approved.filter((s) => s.promote).length,
	counts: Object.fromEntries(STATUS_ORDER.map((status) => [status, countBy(status)])),
	average: approved.reduce((acc, s) => acc + s.degree, 0) / (approved.length || 1),
	percentage: Math.round((approved.length / subjects.length) * 100),
	remaining: subjects.length - approved.length,
}

// Cantidad de materias aprobadas por nota (4 a 10)
export const distribution = Array.from({ length: 7 }, (_, i) => {
	const grade = i + 4
	return { grade, count: approved.filter((s) => s.degree === grade).length }
})

const decimal = new Intl.NumberFormat('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export const formatDecimal = (n) => decimal.format(n)
