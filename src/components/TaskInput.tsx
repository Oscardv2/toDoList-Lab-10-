import { useState } from 'react'

interface TaskInputProps {
	onAdd: (text: string) => void
}

function TaskInput({ onAdd }: TaskInputProps) {
	const [input, setInput] = useState('')

	function handleSubmit(e: React.FormEvent) {
		e.preventDefault()
		const text = input.trim()
		if (text === '') return
		onAdd(text)
		setInput('')
	}

	return (
		<form className="task-input" onSubmit={handleSubmit}>
			<input
				type="text"
				placeholder="Nueva tarea..."
				aria-label="Nueva tarea"
				value={input}
				onChange={e => setInput(e.target.value)}
			/>
			<button type="submit">Agregar Tareita</button>
		</form>
	)
}

export default TaskInput
