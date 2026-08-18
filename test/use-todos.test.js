import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const source = readFileSync(join(root, 'web/src/hooks/useTodos.js'), 'utf8')

test('useTodos default-exports a custom hook', () => {
  assert.match(source, /export default function useTodos/)
})

test('exposes todos, loading, error, addTodo, toggleTodo and deleteTodo', () => {
  assert.match(source, /return \{ todos, loading, error, addTodo, toggleTodo, deleteTodo \}/)
})

test('uses useState for todos, loading and error', () => {
  assert.match(source, /useState\(\[\]\)/)
  assert.match(source, /useState\(true\)/)
  assert.match(source, /useState\(null\)/)
})

test('fetches GET /api/todos on mount via useEffect', () => {
  assert.match(source, /useEffect\(/)
  assert.match(source, /fetch\(/)
  assert.match(source, /method:\s*['"]GET['"]/)
})

test('addTodo POSTs { title } and appends the returned todo', () => {
  assert.match(source, /method:\s*['"]POST['"]/)
  assert.match(source, /JSON\.stringify\(\{ title \}\)/)
  assert.match(source, /setTodos\(\(prev\) => \[\.\.\.prev, created\]\)/)
})

test('toggleTodo finds the todo and PATCHes completed to the opposite value', () => {
  assert.match(source, /todos\.find\(\(t\) => t\.id === id\)/)
  assert.match(source, /method:\s*['"]PATCH['"]/)
  assert.match(source, /completed:\s*!todo\.completed/)
  assert.match(source, /t\.id === id \? updated : t/)
})

test('deleteTodo DELETEs /api/todos/:id and removes it from state', () => {
  assert.match(source, /method:\s*['"]DELETE['"]/)
  assert.match(source, /setTodos\(\(prev\) => prev\.filter\(\(t\) => t\.id !== id\)\)/)
})

test('sets an error message and manages loading on failures', () => {
  assert.match(source, /setError\(err\.message\)/)
  assert.match(source, /setLoading\(true\)/)
  assert.match(source, /setLoading\(false\)/)
})
