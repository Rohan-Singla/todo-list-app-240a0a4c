import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const source = readFileSync(join(root, 'web/src/pages/Home.jsx'), 'utf8')

test('landing page default-exports a functional component', () => {
  assert.match(source, /export default function Home\(\)/)
})

test('landing page is registered at / with a title', () => {
  assert.match(source, /export const route = ['"]\/['"]/)
  assert.match(source, /export const title = ['"]Home['"]/)
})

test('landing page renders a welcome heading', () => {
  assert.match(source, /<h1>Welcome<\/h1>/)
})

test('landing page links to the todo list', () => {
  assert.match(source, /href="#\/todos"/)
  assert.match(source, />\s*Open the todo list/)
})

test('landing page renders feature cards in a grid', () => {
  assert.match(source, /className="grid"/)
  assert.match(source, /className="card"/)
  assert.match(source, />Add tasks<\/h3>/)
  assert.match(source, />Check them off<\/h3>/)
  assert.match(source, />Clear the clutter<\/h3>/)
})
