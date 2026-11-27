import { useEffect, useState } from 'react'
import type { Filter, Task } from './types'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import FilterBar from './components/FilterBar'

const STORAGE_KEY = 'todo-app:tasks'

function loadTasks(): Task[] {
	try {
		const raw = localStorage.getItem(STORAGE_KEY)
		return raw ? (JSON.parse(raw) as Task[]) : []
	} catch {
		return []
	}
}

function App() {
	// Lazy initializer: lee localStorage solo en el primer render
	const [tasks, setTasks] = useState<Task[]>(loadTasks)
	const [filter, setFilter] = useState<Filter>('all')

	// Cada vez que cambian las tareas, se guardan
	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
	}, [tasks])

	const addTask = (text: string) => {
		const newTask: Task = { id: Date.now(), text, done: false }
		setTasks(prev => [newTask, ...prev])
	}

	const toggleTask = (id: number) => {
		setTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
	}

	const removeTask = (id: number) => {
		setTasks(prev => prev.filter(t => t.id !== id))
	}

	const editTask = (id: number, text: string) => {
		setTasks(prev => prev.map(t => (t.id === id ? { ...t, text } : t)))
	}

	const visibleTasks = tasks.filter(t => {
		if (filter === 'pending') return !t.done
		if (filter === 'completed') return t.done
		return true
	})

	const pendingCount = tasks.filter(t => !t.done).length

	return (
		<div className="app">
			<h1>Todo List</h1>
			<TaskInput onAdd={addTask} />
			<FilterBar current={filter} onChange={setFilter} />
			<TaskList
				tasks={visibleTasks}
				filter={filter}
				onToggle={toggleTask}
				onRemove={removeTask}
				onEdit={editTask}
			/>
			<p className="counter">
				{pendingCount === 1 ? '1 tarea pendiente' : `${pendingCount} tareas pendientes`}
			</p>
		</div>
	)
}

export default App
