import { useEffect, useState } from 'react'

/**
 * Funciona igual que useState, pero el valor se guarda en localStorage
 * bajo la clave `key`, así sobrevive a recargar la página.
 *
 * const [tasks, setTasks] = useLocalStorage<Task[]>('todo-app:tasks', [])
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
	// 1) Estado inicial: se intenta leer de localStorage (solo en el primer render).
	const [value, setValue] = useState<T>(() => {
		try {
			const raw = window.localStorage.getItem(key)
			return raw !== null ? (JSON.parse(raw) as T) : initialValue
		} catch {
			// JSON corrupto o localStorage no disponible (modo privado, etc.)
			return initialValue
		}
	})

	// 2) Sincronizar hacia localStorage: cada vez que cambia `value` (o `key`).
	useEffect(() => {
		try {
			window.localStorage.setItem(key, JSON.stringify(value))
		} catch (error) {
			console.error(`useLocalStorage: no se pudo guardar "${key}"`, error)
		}
	}, [key, value])

	// 3) Sincronizar entre pestañas: el evento 'storage' se dispara en las
	//    OTRAS pestañas cuando una pestaña modifica localStorage.
	useEffect(() => {
		function handleStorage(e: StorageEvent) {
			if (e.key !== key || e.newValue === null) return
			try {
				setValue(JSON.parse(e.newValue) as T)
			} catch {
				/* valor inválido: se ignora */
			}
		}
		window.addEventListener('storage', handleStorage)
		return () => window.removeEventListener('storage', handleStorage) // limpieza
	}, [key])

	return [value, setValue] as const
}
