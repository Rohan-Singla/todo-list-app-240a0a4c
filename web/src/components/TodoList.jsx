import React from 'react'

const styles = {
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 0',
    borderBottom: '1px solid #e5e5e5',
  },
  title: {
    flex: 1,
  },
  completedTitle: {
    flex: 1,
    textDecoration: 'line-through',
    color: '#9ca3af',
  },
  deleteButton: {
    cursor: 'pointer',
    border: 'none',
    background: 'transparent',
    color: '#dc2626',
    fontSize: '14px',
  },
  empty: {
    color: '#6b7280',
  },
}

export default function TodoList({ todos = [], onToggle, onDelete }) {
  if (!todos || todos.length === 0) {
    return <p style={styles.empty}>No todos yet.</p>
  }

  return (
    <ul style={styles.list}>
      {todos.map((todo) => (
        <li key={todo.id} style={styles.item}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
          />
          <span style={todo.completed ? styles.completedTitle : styles.title}>
            {todo.title}
          </span>
          <button
            type="button"
            style={styles.deleteButton}
            onClick={() => onDelete(todo.id)}
            aria-label={`Delete ${todo.title}`}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  )
}
