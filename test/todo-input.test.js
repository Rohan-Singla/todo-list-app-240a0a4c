import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = readFileSync(
  join(
    dirname(fileURLToPath(import.meta.url)),
    '..',
    'web',
    'src',
    'components',
    'TodoInput.jsx'
  ),
  'utf8'
)

test('TodoInput default-exports a functional component', () => {
  assert.match(source, /export default function TodoInput/)
  assert.match(source, /useState/)
})

test('renders a form with a text input and an Add submit button', () => {
  assert.match(source, /<form/)
  assert.match(source, /onSubmit=/)
  assert.match(source, /type="text"/)
  assert.match(source, /type="submit"/)
  assert.match(source, />Add</)
})

test('prevents default and guards empty submissions', () => {
  assert.match(source, /event\.preventDefault\(\)/)
  assert.match(source, /const trimmed = value\.trim\(\)/)
  assert.match(source, /if \(!trimmed\) return/)
})

test('calls onAdd with the trimmed value and clears the input', () => {
  assert.match(source, /onAdd\(trimmed\)/)
  assert.match(source, /setValue\(''\)/)
})

test('disables the button while the input is empty', () => {
  assert.match(source, /disabled=\{disabled\}/)
  assert.match(source, /value\.trim\(\) === ''/)
})

test('uses inline styles and does not import a css file', () => {
  assert.match(source, /style=/)
  assert.doesNotMatch(source, /import .*\.css/)
})
