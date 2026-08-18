import TodoInput from '../components/TodoInput'
import TodoList from '../components/TodoList'
import useTodos from '../hooks/useTodos'

export const route = '/todos'
export const title = 'Todo List'

export default function Todos() {
  const { todos, loading, error, addTodo, toggleTodo, deleteTodo } = useTodos()

  return (
    <div className="stack">
      <h1>Todo List</h1>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p role="alert" style={{ color: '#ef4444' }}>
          {error}
        </p>
      ) : (
        <>
          <TodoInput onAdd={addTodo} />
          <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
        </>
      )}
    </div>
  )
}
