import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import request from 'supertest'
import { createApp } from '../server/index.js'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const pageSource = readFileSync(join(root, 'web/src/pages/Products.jsx'), 'utf8')
const formSource = readFileSync(join(root, 'web/src/components/ProductForm.jsx'), 'utf8')
const listSource = readFileSync(join(root, 'web/src/components/ProductList.jsx'), 'utf8')
const hookSource = readFileSync(join(root, 'web/src/hooks/useProducts.js'), 'utf8')

const app = await createApp()
let createdId = null

// --- API integration ---

test('GET /api/products returns 3 seeded products', async () => {
  const res = await request(app).get('/api/products')
  assert.equal(res.status, 200)
  assert.ok(Array.isArray(res.body))
  assert.equal(res.body.length, 3)
  for (const product of res.body) {
    assert.equal(typeof product.id, 'string')
    assert.equal(typeof product.name, 'string')
    assert.equal(typeof product.price, 'number')
    assert.equal(typeof product.inStock, 'boolean')
  }
})

test('GET /api/products?q= filters by name case-insensitively', async () => {
  const res = await request(app).get('/api/products?q=NOTE')
  assert.equal(res.status, 200)
  assert.equal(res.body.length, 1)
  assert.equal(res.body[0].name, 'Notebook')
})

test('GET /api/products/:id returns a single product', async () => {
  const res = await request(app).get('/api/products/1')
  assert.equal(res.status, 200)
  assert.equal(res.body.id, '1')
  assert.equal(res.body.name, 'Notebook')
})

test('GET /api/products/:id returns 404 for an unknown product', async () => {
  const res = await request(app).get('/api/products/does-not-exist')
  assert.equal(res.status, 404)
  assert.ok(res.body.error)
})

test('POST /api/products creates a product with a generated id', async () => {
  const res = await request(app)
    .post('/api/products')
    .send({ name: 'Stapler', price: 9.99 })
  assert.equal(res.status, 201)
  assert.equal(typeof res.body.id, 'string')
  assert.equal(res.body.name, 'Stapler')
  assert.equal(res.body.price, 9.99)
  assert.equal(res.body.inStock, true)
  createdId = res.body.id
})

test('POST /api/products rejects a missing name', async () => {
  const res = await request(app).post('/api/products').send({ price: 1 })
  assert.equal(res.status, 400)
  assert.ok(res.body.error)
})

test('POST /api/products rejects a negative price', async () => {
  const res = await request(app)
    .post('/api/products')
    .send({ name: 'Bad price', price: -1 })
  assert.equal(res.status, 400)
  assert.ok(res.body.error)
})

test('POST /api/products rejects a non-numeric price', async () => {
  const res = await request(app)
    .post('/api/products')
    .send({ name: 'Bad price', price: 'free' })
  assert.equal(res.status, 400)
  assert.ok(res.body.error)
})

test('POST /api/products rejects a non-boolean inStock', async () => {
  const res = await request(app)
    .post('/api/products')
    .send({ name: 'Bad stock', price: 1, inStock: 'yes' })
  assert.equal(res.status, 400)
  assert.ok(res.body.error)
})

test('PATCH /api/products/:id updates fields', async () => {
  assert.ok(createdId, 'expected a created product id from the POST test')
  const res = await request(app)
    .patch(`/api/products/${createdId}`)
    .send({ name: 'Heavy-duty stapler', price: 12.5, inStock: false })
  assert.equal(res.status, 200)
  assert.equal(res.body.id, createdId)
  assert.equal(res.body.name, 'Heavy-duty stapler')
  assert.equal(res.body.price, 12.5)
  assert.equal(res.body.inStock, false)
})

test('PATCH /api/products/:id supports updating a single field', async () => {
  assert.ok(createdId)
  const res = await request(app)
    .patch(`/api/products/${createdId}`)
    .send({ inStock: true })
  assert.equal(res.status, 200)
  assert.equal(res.body.id, createdId)
  assert.equal(res.body.name, 'Heavy-duty stapler')
  assert.equal(res.body.price, 12.5)
  assert.equal(res.body.inStock, true)
})

test('PATCH /api/products/:id returns 404 for an unknown product', async () => {
  const res = await request(app)
    .patch('/api/products/does-not-exist')
    .send({ name: 'Nope' })
  assert.equal(res.status, 404)
  assert.ok(res.body.error)
})

test('DELETE /api/products/:id deletes a product and returns 204', async () => {
  assert.ok(createdId)
  const res = await request(app).delete(`/api/products/${createdId}`)
  assert.equal(res.status, 204)

  const list = await request(app).get('/api/products')
  assert.equal(list.status, 200)
  assert.equal(list.body.length, 3)
  assert.ok(!list.body.some((product) => product.id === createdId))
})

test('DELETE /api/products/:id returns 404 for an unknown product', async () => {
  const res = await request(app).delete('/api/products/does-not-exist')
  assert.equal(res.status, 404)
  assert.ok(res.body.error)
})

// --- Page shape ---

test('Products page default-exports a functional component', () => {
  assert.match(pageSource, /export default function Products\(\)/)
})

test('Products page is auto-discovered at /products with a title', () => {
  assert.match(pageSource, /export const route = ['"]\/products['"]/)
  assert.match(pageSource, /export const title = ['"]Products['"]/)
})

test('Products page imports the useProducts hook and product components', () => {
  assert.match(pageSource, /import useProducts from ['"]\.\.\/hooks\/useProducts['"]/)
  assert.match(pageSource, /import ProductForm from ['"]\.\.\/components\/ProductForm['"]/)
  assert.match(pageSource, /import ProductList from ['"]\.\.\/components\/ProductList['"]/)
})

test('Products page reads data and handlers from useProducts', () => {
  assert.match(pageSource, /useProducts\(\)/)
  assert.match(pageSource, /\{ products, loading, error, addProduct, toggleStock, deleteProduct \}/)
})

test('Products page renders a Products heading', () => {
  assert.match(pageSource, /<h1>Products<\/h1>/)
})

test('Products page shows loading and error states', () => {
  assert.match(pageSource, /loading \?/)
  assert.match(pageSource, />Loading\.\.\.<\/p>/)
  assert.match(pageSource, /error \?/)
  assert.match(pageSource, /\{error\}/)
})

test('Products page wires handlers into ProductForm and ProductList', () => {
  assert.match(pageSource, /<ProductForm onAdd=\{addProduct\} \/>/)
  assert.match(pageSource, /products=\{products\}/)
  assert.match(pageSource, /onToggleStock=\{toggleStock\}/)
  assert.match(pageSource, /onDelete=\{deleteProduct\}/)
})

// --- Component shape ---

test('ProductForm renders a form with name, price, stock and submit controls', () => {
  assert.match(formSource, /export default function ProductForm/)
  assert.match(formSource, /<form/)
  assert.match(formSource, /onSubmit=/)
  assert.match(formSource, /type="text"/)
  assert.match(formSource, /type="number"/)
  assert.match(formSource, /type="checkbox"/)
  assert.match(formSource, /type="submit"/)
  assert.match(formSource, />Add</)
})

test('ProductForm prevents default and guards invalid submissions', () => {
  assert.match(formSource, /event\.preventDefault\(\)/)
  assert.match(formSource, /const trimmedName = name\.trim\(\)/)
  assert.match(formSource, /if \(!trimmedName\) return/)
  assert.match(formSource, /numericPrice < 0/)
})

test('ProductForm calls onAdd with parsed fields and resets the form', () => {
  assert.match(formSource, /onAdd\(\{ name: trimmedName, price: numericPrice, inStock \}\)/)
  assert.match(formSource, /setName\(''\)/)
  assert.match(formSource, /setPrice\(''\)/)
  assert.match(formSource, /setInStock\(true\)/)
})

test('ProductForm disables the button while the form is invalid', () => {
  assert.match(formSource, /disabled=\{disabled\}/)
  assert.match(formSource, /name\.trim\(\) === ''/)
})

test('ProductList renders a list with an empty message', () => {
  assert.match(listSource, /export default function ProductList/)
  assert.match(listSource, /<ul/)
  assert.match(listSource, /No products yet\./)
})

test('ProductList formats prices and toggles stock', () => {
  assert.match(listSource, /Number\(product\.price\)\.toFixed\(2\)/)
  assert.match(listSource, /onToggleStock\(product\.id\)/)
  assert.match(listSource, /product\.inStock \? 'In stock' : 'Out of stock'/)
})

test('ProductList deletes products', () => {
  assert.match(listSource, /onDelete\(product\.id\)/)
  assert.match(listSource, /aria-label=\{`Delete \$\{product\.name\}`\}/)
})

// --- Hook shape ---

test('useProducts default-exports a custom hook', () => {
  assert.match(hookSource, /export default function useProducts/)
})

test('useProducts exposes products, loading, error and handlers', () => {
  assert.match(hookSource, /return \{ products, loading, error, addProduct, toggleStock, deleteProduct \}/)
})

test('useProducts uses useState for products, loading and error', () => {
  assert.match(hookSource, /useState\(\[\]\)/)
  assert.match(hookSource, /useState\(true\)/)
  assert.match(hookSource, /useState\(null\)/)
})

test('useProducts fetches GET /api/products on mount', () => {
  assert.match(hookSource, /useEffect\(/)
  assert.match(hookSource, /fetch\(/)
  assert.match(hookSource, /method:\s*['"]GET['"]/)
})

test('useProducts addProduct POSTs and appends the created product', () => {
  assert.match(hookSource, /method:\s*['"]POST['"]/)
  assert.match(hookSource, /JSON\.stringify\(\{ name, price, inStock \}\)/)
  assert.match(hookSource, /setProducts\(\(prev\) => \[\.\.\.prev, created\]\)/)
})

test('useProducts toggleStock PATCHes inStock to the opposite value', () => {
  assert.match(hookSource, /products\.find\(\(p\) => p\.id === id\)/)
  assert.match(hookSource, /method:\s*['"]PATCH['"]/)
  assert.match(hookSource, /inStock:\s*!product\.inStock/)
  assert.match(hookSource, /p\.id === id \? updated : p/)
})

test('useProducts deleteProduct DELETEs and removes it from state', () => {
  assert.match(hookSource, /method:\s*['"]DELETE['"]/)
  assert.match(hookSource, /setProducts\(\(prev\) => prev\.filter\(\(p\) => p\.id !== id\)\)/)
})

test('useProducts sets errors and manages loading', () => {
  assert.match(hookSource, /setError\(err\.message\)/)
  assert.match(hookSource, /setLoading\(true\)/)
  assert.match(hookSource, /setLoading\(false\)/)
})
