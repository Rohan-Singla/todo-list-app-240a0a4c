import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const source = readFileSync(join(root, 'web/src/pages/Todos.jsx'), 'utf8')

test('Todos page default-exports a functional component', () => {
  assert.match(source, /export default function Todos\(\)/)
})

test('Todos page is auto-discovered at /todos with a title', () => {
  assert.match(source, /export const route = ['"]\/todos['"]/)
  assert.match(source, /export const title = ['"]Todo List['"]/)
})

test('Todos page imports the useTodos hook and todo components', () => {
  assert.match(source, /import useTodos from ['"]\.\.\/hooks\/useTodos['"]/)
  assert.match(source, /import TodoInput from ['"]\.\.\/components\/TodoInput['"]/)
  assert.match(source, /import TodoList from ['"]\.\.\/components\/TodoList['"]/)
})

test('Todos page reads data and handlers from useTodos', () => {
  assert.match(source, /useTodos\(\)/)
  assert.match(source, /\{ todos, loading, error, addTodo, toggleTodo, deleteTodo \}/)
})

test('Todos page renders a Todo List heading', () => {
  assert.match(source, /<h1>Todo List<\/h1>/)
})

test('Todos page shows a loading message while loading', () => {
  assert.match(source, /loading \?/)
  assert.match(source, />Loading\.\.\.<\/p>/)
})

test('Todos page shows the error message when present', () => {
  assert.match(source, /error \?/)
  assert.match(source, /\{error\}/)
})

test('Todos page wires handlers into TodoInput and TodoList', () => {
  assert.match(source, /<TodoInput onAdd=\{addTodo\} \/>/)
  assert.match(source, /<TodoList todos=\{todos\} onToggle=\{toggleTodo\} onDelete=\{deleteTodo\} \/>/)
})
