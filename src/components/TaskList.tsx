import type { Filter, Task } from '../types'
import TaskItem from './TaskItem'

interface TaskListProps {
	tasks: Task[]
	filter: Filter
	onToggle: (id: number) => void
	onRemove: (id: number) => void
	onEdit: (id: number, text: string) => void
}

const emptyMessages: Record<Filter, string> = {
	all: 'No hay tareas aún.',
	pending: 'No tienes tareas pendientes 🎉',
	completed: 'Todavía no completaste ninguna tarea.',
}

function TaskList({ tasks, filter, onToggle, onRemove, onEdit }: TaskListProps) {
	return (
		<ul className="lista-tareas">
			{tasks.length === 0 && <li className="empty">{emptyMessages[filter]}</li>}
			{tasks.map(task => (
				<TaskItem
					key={task.id}
					task={task}
					onToggle={onToggle}
					onRemove={onRemove}
					onEdit={onEdit}
				/>
			))}
		</ul>
	)
}

export default TaskList
