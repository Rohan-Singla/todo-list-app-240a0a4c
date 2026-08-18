import { useCallback, useEffect, useState } from 'react'

const API = '/api/todos'

/**
 * Tiny fetch helper scoped to the todo API. Returns parsed JSON, or null for
 * responses with no body (e.g. 204 No Content from DELETE).
 */
async function request(path, { method = 'GET', body } = {}) {
  const res = await fetch(path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body,
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error ?? `${method} ${path} → ${res.status}`)
  }
  return res.status === 204 ? null : res.json()
}

/**
 * Manages the todo list and its API interactions.
 *
 * Exposes { todos, loading, error, addTodo, toggleTodo, deleteTodo }:
 *  - todos:        the current list of todos
 *  - loading:      true while any request is in flight
 *  - error:        the message from the most recent failed request, or null
 *  - addTodo:      POSTs { title } to /api/todos and appends the created todo
 *  - toggleTodo:   PATCHes /api/todos/:id with { completed: !todo.completed }
 *  - deleteTodo:   DELETEs /api/todos/:id and removes it from state
 */
export default function useTodos() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await request(API, { method: 'GET' })
      setTodos(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const addTodo = useCallback(async (title) => {
    setLoading(true)
    setError(null)
    try {
      const created = await request(API, {
        method: 'POST',
        body: JSON.stringify({ title }),
      })
      setTodos((prev) => [...prev, created])
      return created
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const toggleTodo = useCallback(
    async (id) => {
      const todo = todos.find((t) => t.id === id)
      if (!todo) return

      setLoading(true)
      setError(null)
      try {
        const updated = await request(`${API}/${id}`, {
          method: 'PATCH',
          body: JSON.stringify({ completed: !todo.completed }),
        })
        setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
        return updated
      } catch (err) {
        setError(err.message)
        throw err
      } finally {
        setLoading(false)
      }
    },
    [todos]
  )

  const deleteTodo = useCallback(async (id) => {
    setLoading(true)
    setError(null)
    try {
      await request(`${API}/${id}`, { method: 'DELETE' })
      setTodos((prev) => prev.filter((t) => t.id !== id))
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return { todos, loading, error, addTodo, toggleTodo, deleteTodo }
}
