/**
 * Todo REST API.
 *
 * Backed by the shared in-memory `collection('todos')` from server/store.js.
 * Seeds three initial todos the first time the collection is empty, so callers
 * always have something to list on their first request.
 */
import { Router } from 'express'
import { collection } from '../store.js'

export const basePath = '/api/todos'

const SEED = [
  { title: 'Learn Express', completed: false },
  { title: 'Write tests', completed: false },
  { title: 'Ship the todo API', completed: false },
]

const todos = collection('todos')

let seeded = false
function ensureSeed() {
  if (seeded) return
  seeded = true
  if (todos.all().length === 0) {
    for (const row of SEED) todos.insert(row)
  }
}

const router = Router()

router.get('/', (_req, res) => {
  ensureSeed()
  res.json(todos.all())
})

router.post('/', (req, res) => {
  ensureSeed()
  const { title } = req.body ?? {}
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'title must be a non-empty string' })
  }
  const todo = todos.insert({ title: title.trim(), completed: false })
  res.status(201).json(todo)
})

router.patch('/:id', (req, res) => {
  ensureSeed()
  const { title, completed } = req.body ?? {}

  const patch = {}
  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'title must be a non-empty string' })
    }
    patch.title = title.trim()
  }
  if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ error: 'completed must be a boolean' })
    }
    patch.completed = completed
  }

  const updated = todos.update(req.params.id, patch)
  if (!updated) {
    return res.status(404).json({ error: 'Todo not found' })
  }
  res.json(updated)
})

router.delete('/:id', (req, res) => {
  ensureSeed()
  const removed = todos.remove(req.params.id)
  if (!removed) {
    return res.status(404).json({ error: 'Todo not found' })
  }
  res.status(204).end()
})

export default router
