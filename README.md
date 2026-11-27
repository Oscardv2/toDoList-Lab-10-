# To-Do List App

Aplicación de lista de tareas hecha con **React 19 + TypeScript + Vite**.
Es la evolución del demo de clase, con las mejoras de la **Parte 1** y la
integración avanzada **A (useEffect + Custom Hook)** de la **Parte 2**.

## Cómo ejecutarla

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # chequeo de tipos + build de producción
```

## Funcionalidades

- Agregar, completar (checkbox) y eliminar tareas.
- **Editar** el texto de una tarea.
- **Filtros**: Todas / Pendientes / Completadas.
- **Contador** de tareas pendientes.
- **Persistencia** en `localStorage`: las tareas no se borran al recargar.

---

## Parte 1: mejoras implementadas

Elegí las **5 mejoras**.

### 1. Guardar en localStorage
Las tareas se guardan en `localStorage` bajo la clave `todo-app:tasks` y se
leen al iniciar la app. (En la Parte 2 esta lógica se movió a un custom hook,
ver más abajo.)

### 2. Editar el texto de una tarea
En `TaskItem.tsx`, cada tarea tiene un estado local `isEditing`:
- Se entra en modo edición con el botón **Editar** o con **doble clic** sobre el texto.
- **Enter** o el botón *Guardar* confirman; **Escape** o *Cancelar* descartan el cambio.
- Si el texto queda vacío, se conserva el texto anterior (no se permiten tareas vacías).

### 3. Filtros
`App` guarda un estado `filter` (`'all' | 'pending' | 'completed'`) y calcula
`visibleTasks` filtrando el arreglo de tareas. El componente `FilterBar`
muestra los botones y resalta el filtro activo. Cada filtro tiene su propio
mensaje cuando la lista está vacía.

### 4. Separación en componentes

```
src/
├── App.tsx                  # estado global (tareas, filtro) y composición
├── types.ts                 # Task y Filter
├── index.css                # estilos
├── components/
│   ├── TaskInput.tsx        # formulario para agregar tareas
│   ├── TaskList.tsx         # lista (o mensaje de vacío)
│   ├── TaskItem.tsx         # una tarea: checkbox, edición y borrado
│   └── FilterBar.tsx        # botones de filtro
└── hooks/
    └── useLocalStorage.ts   # custom hook (Parte 2)
```

`App` es el único que tiene el estado de las tareas; los componentes hijos
reciben datos y funciones por **props** (`onAdd`, `onToggle`, `onRemove`,
`onEdit`), siguiendo el patrón de "levantar el estado" (*lifting state up*).
`TaskInput` mantiene solo el texto que se está escribiendo, porque ese dato
no le interesa a nadie más.

### 5. Contador de tareas pendientes
Se calcula en cada render con `tasks.filter(t => !t.done).length`. No se
guarda en un estado aparte porque es un **valor derivado**: guardarlo
duplicaría información y podría desincronizarse.

---

## Parte 2: Opción A, useEffect + Custom Hook `useLocalStorage`

Archivo: [`src/hooks/useLocalStorage.ts`](src/hooks/useLocalStorage.ts)

### Uso

```tsx
// Antes:
const [tasks, setTasks] = useState<Task[]>([])

// Ahora (misma API, pero persistente):
const [tasks, setTasks] = useLocalStorage<Task[]>('todo-app:tasks', [])
```

El hook recibe una **clave** y un **valor inicial**, y devuelve `[value, setValue]`,
igual que `useState`. Por eso `App` casi no cambia.

### Cómo funciona

1. **Estado inicial con lazy initializer.**
   `useState(() => { ... })` ejecuta la función solo en el primer render. Ahí se
   lee `localStorage.getItem(key)` y se convierte con `JSON.parse`. Si no hay nada
   guardado, o el JSON está corrupto, o `localStorage` no está disponible
   (por ejemplo en modo privado), se usa `initialValue`. Todo va dentro de
   `try/catch`.

2. **`useEffect` para guardar.**
   ```ts
   useEffect(() => {
     localStorage.setItem(key, JSON.stringify(value))
   }, [key, value])
   ```
   Con `[key, value]` como dependencias, el efecto se ejecuta después de cada
   render en el que cambia el valor, así que cualquier `setTasks(...)` queda
   guardado automáticamente, sin tener que acordarse de guardar manualmente.
   `localStorage` solo almacena strings, por eso se usa `JSON.stringify`.

3. **`useEffect` para sincronizar entre pestañas.**
   El navegador dispara el evento `storage` en las *otras* pestañas cuando una
   pestaña modifica `localStorage`. El hook se suscribe con `addEventListener`
   y actualiza su estado. La función de retorno del efecto
   (`removeEventListener`) es la **limpieza**, que evita fugas de memoria
   cuando el componente se desmonta.

4. **Genérico (`<T>`).**
   El hook sirve para cualquier tipo (tareas, un número, un objeto...) y
   TypeScript infiere el tipo del valor devuelto.

### ¿Por qué un custom hook?
Separa la lógica de persistencia de la lógica de la app. `App` solo se ocupa de
tareas; el hook se encarga de guardar/leer, y se puede **reutilizar** en
cualquier otro componente con otra clave.

---

## Decisiones y mejoras al proyecto base

- Renombré `vite.config.ts.ts` a `vite.config.ts` (tenía doble extensión).
- Quité la dependencia `tailwind`, que no era Tailwind CSS real y no se usaba.
- Agregué `src/index.css` con estilos propios (incluye modo oscuro automático).
- Reemplacé el `<span onClick>` para completar tareas por un **checkbox** real,
  que es más accesible (teclado y lectores de pantalla), y el área de agregar
  tarea ahora es un `<form>`, así que **Enter** también agrega.
- Se usa `setTasks(prev => ...)` (actualización funcional) para evitar leer
  estado desactualizado.
