import { useState } from 'react'
import type { Task } from '../types'

interface TaskItemProps {
	task: Task
	onToggle: (id: number) => void
	onRemove: (id: number) => void
	onEdit: (id: number, text: string) => void
}

function TaskItem({ task, onToggle, onRemove, onEdit }: TaskItemProps) {
	const [isEditing, setIsEditing] = useState(false)
	const [draft, setDraft] = useState(task.text)

	function startEditing() {
		setDraft(task.text)
		setIsEditing(true)
	}

	function save() {
		const text = draft.trim()
		// Si queda vacío, se descarta el cambio y se conserva el texto anterior
		if (text !== '' && text !== task.text) onEdit(task.id, text)
		setIsEditing(false)
	}

	function cancel() {
		setIsEditing(false)
	}

	if (isEditing) {
		return (
			<li className="linea-tarea editing">
				<input
					type="text"
					autoFocus
					aria-label="Editar texto de la tarea"
					value={draft}
					onChange={e => setDraft(e.target.value)}
					onKeyDown={e => {
						if (e.key === 'Enter') save()
						if (e.key === 'Escape') cancel()
					}}
				/>
				<button onClick={save} title="Guardar cambios">Guardar</button>
				<button onClick={cancel} title="Cancelar edición" className="secondary">Cancelar</button>
			</li>
		)
	}

	return (
		<li className="linea-tarea">
			<input
				type="checkbox"
				checked={task.done}
				onChange={() => onToggle(task.id)}
				aria-label={`Marcar "${task.text}" como completada`}
			/>
			<span
				className={task.done ? 'done' : ''}
				onDoubleClick={startEditing}
				title="Doble clic para editar"
			>
				{task.text}
			</span>
			<button onClick={startEditing} title="Editar tarea" className="secondary">Editar</button>
			<button onClick={() => onRemove(task.id)} title="Eliminar tarea" className="danger">x</button>
		</li>
	)
}

export default TaskItem
