import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const source = readFileSync(
  join(root, 'web', 'src', 'pages', 'BlackWhiteToggle.jsx'),
  'utf8'
)

test('BlackWhiteToggle page default-exports a functional component', () => {
  assert.match(source, /export default function BlackWhiteToggle\(\)/)
})

test('BlackWhiteToggle is auto-discovered at /toggle with a title', () => {
  assert.match(source, /export const route = ['"]\/toggle['"]/)
  assert.match(source, /export const title = ['"]Black & White['"]/)
})

test('BlackWhiteToggle tracks black/white state with useState', () => {
  assert.match(source, /const \[black, setBlack\] = useState\(true\)/)
})

test('renders an accessible switch that reflects the state', () => {
  assert.match(source, /role=["']switch["']/)
  assert.match(source, /aria-checked=\{black\}/)
  assert.match(source, /aria-label=["']Toggle black and white["']/)
})

test('toggles the state when the switch is clicked', () => {
  assert.match(source, /onClick=\{\(\) => setBlack\(\(prev\) => !prev\)\}/)
})

test('uses pure black and white for the panel, track, and knob', () => {
  assert.match(source, /#000000/)
  assert.match(source, /#ffffff/)
})

test('moves the knob between black and white positions', () => {
  assert.match(source, /translateX\(0\)/)
  assert.match(source, /translateX\(26px\)/)
})

test('labels the current black/white mode', () => {
  assert.match(source, /\{black \? 'Black' : 'White'\}/)
})

test('renders a heading and a muted helper line', () => {
  assert.match(source, /<h1>Black &amp; White Toggle<\/h1>/)
  assert.match(source, /Flip the switch to switch between black and white\./)
})
