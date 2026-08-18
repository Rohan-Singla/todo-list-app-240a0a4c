/**
 * Products REST API.
 *
 * Backed by the shared in-memory `collection('products')` from server/store.js.
 * Seeded with three sample products so callers always have something to list.
 */
import { Router } from 'express'
import { collection } from '../store.js'

export const basePath = '/api/products'

const SEED = [
  { name: 'Notebook', price: 4.5, inStock: true },
  { name: 'Mechanical pencil', price: 2.25, inStock: true },
  { name: 'Eraser', price: 0.75, inStock: false },
]

const products = collection('products', SEED)

function isValidName(value) {
  return typeof value === 'string' && value.trim() !== ''
}

function isValidPrice(value) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

function normalizePatch({ name, price, inStock }) {
  const patch = {}
  if (name !== undefined) {
    if (!isValidName(name)) return { error: 'name must be a non-empty string' }
    patch.name = name.trim()
  }
  if (price !== undefined) {
    if (!isValidPrice(price)) return { error: 'price must be a non-negative number' }
    patch.price = price
  }
  if (inStock !== undefined) {
    if (typeof inStock !== 'boolean') return { error: 'inStock must be a boolean' }
    patch.inStock = inStock
  }
  return { patch }
}

const router = Router()

router.get('/', (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : ''
  const all = products.all()
  if (!q) return res.json(all)
  res.json(all.filter((product) => product.name.toLowerCase().includes(q)))
})

router.get('/:id', (req, res) => {
  const product = products.find(req.params.id)
  if (!product) return res.status(404).json({ error: 'Product not found' })
  res.json(product)
})

router.post('/', (req, res) => {
  const { name, price, inStock } = req.body ?? {}

  if (!isValidName(name)) {
    return res.status(400).json({ error: 'name must be a non-empty string' })
  }
  if (!isValidPrice(price)) {
    return res.status(400).json({ error: 'price must be a non-negative number' })
  }
  if (inStock !== undefined && typeof inStock !== 'boolean') {
    return res.status(400).json({ error: 'inStock must be a boolean' })
  }

  const created = products.insert({
    name: name.trim(),
    price,
    inStock: inStock ?? true,
  })
  res.status(201).json(created)
})

router.patch('/:id', (req, res) => {
  const { name, price, inStock } = req.body ?? {}
  const { patch, error } = normalizePatch({ name, price, inStock })
  if (error) return res.status(400).json({ error })

  const updated = products.update(req.params.id, patch)
  if (!updated) return res.status(404).json({ error: 'Product not found' })
  res.json(updated)
})

router.delete('/:id', (req, res) => {
  if (!products.remove(req.params.id)) {
    return res.status(404).json({ error: 'Product not found' })
  }
  res.status(204).end()
})

export default router
