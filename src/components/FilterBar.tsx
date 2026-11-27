import type { Filter } from '../types'

interface FilterBarProps {
	current: Filter
	onChange: (filter: Filter) => void
}

const options: { value: Filter; label: string }[] = [
	{ value: 'all', label: 'Todas' },
	{ value: 'pending', label: 'Pendientes' },
	{ value: 'completed', label: 'Completadas' },
]

function FilterBar({ current, onChange }: FilterBarProps) {
	return (
		<div className="filters" role="group" aria-label="Filtrar tareas">
			{options.map(opt => (
				<button
					key={opt.value}
					className={current === opt.value ? 'active' : ''}
					aria-pressed={current === opt.value}
					onClick={() => onChange(opt.value)}
				>
					{opt.label}
				</button>
			))}
		</div>
	)
}

export default FilterBar
