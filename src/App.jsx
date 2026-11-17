import { Overview } from './components/Overview'
import { Grades } from './components/Grades'
import { Remaining } from './components/Remaining'
import { Plan } from './components/Plan'

export const App = () => {
	return (
		<main className="page">
			<Overview />
			<Grades />
			<Remaining />
			<Plan />
		</main>
	)
}
