import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const source = readFileSync(join(root, 'web/src/components/TodoList.jsx'), 'utf8')

test('TodoList exports a default component', () => {
  assert.match(source, /export default function TodoList/)
})

test('TodoList renders an unordered list', () => {
  assert.match(source, /<ul/)
  assert.match(source, /<\/ul>/)
})

test('TodoList renders the empty message when there are no todos', () => {
  assert.match(source, /No todos yet\./)
})

test('TodoList renders a checkbox that calls onToggle', () => {
  assert.match(source, /type=["']checkbox["']/)
  assert.match(source, /checked=\{todo\.completed\}/)
  assert.match(source, /onChange=\{\(\) => onToggle\(todo\.id\)\}/)
})

test('TodoList renders a delete button that calls onDelete', () => {
  assert.match(source, /onClick=\{\(\) => onDelete\(todo\.id\)\}/)
})

test('TodoList strikes through completed titles', () => {
  assert.match(source, /textDecoration:\s*['"]line-through['"]/)
})
