import test from 'node:test'
import assert from 'node:assert/strict'
import request from 'supertest'
import { createApp } from '../server/index.js'

const app = await createApp()

let createdId = null

test('GET /api/todos seeds and returns 3 initial todos', async () => {
  const res = await request(app).get('/api/todos')
  assert.equal(res.status, 200)
  assert.ok(Array.isArray(res.body))
  assert.equal(res.body.length, 3)
  for (const todo of res.body) {
    assert.equal(typeof todo.id, 'string')
    assert.equal(typeof todo.title, 'string')
    assert.equal(typeof todo.completed, 'boolean')
  }
})

test('POST /api/todos creates a todo with a generated id', async () => {
  const res = await request(app).post('/api/todos').send({ title: 'Buy milk' })
  assert.equal(res.status, 201)
  assert.equal(typeof res.body.id, 'string')
  assert.equal(res.body.title, 'Buy milk')
  assert.equal(res.body.completed, false)
  createdId = res.body.id
})

test('POST /api/todos rejects a missing title', async () => {
  const res = await request(app).post('/api/todos').send({})
  assert.equal(res.status, 400)
  assert.ok(res.body.error)
})

test('PATCH /api/todos/:id updates title and completed', async () => {
  assert.ok(createdId, 'expected a created todo id from the POST test')
  const res = await request(app)
    .patch(`/api/todos/${createdId}`)
    .send({ title: 'Buy oat milk', completed: true })
  assert.equal(res.status, 200)
  assert.equal(res.body.id, createdId)
  assert.equal(res.body.title, 'Buy oat milk')
  assert.equal(res.body.completed, true)
})

test('PATCH /api/todos/:id supports updating a single field', async () => {
  assert.ok(createdId)
  const res = await request(app)
    .patch(`/api/todos/${createdId}`)
    .send({ completed: false })
  assert.equal(res.status, 200)
  assert.equal(res.body.id, createdId)
  assert.equal(res.body.title, 'Buy oat milk')
  assert.equal(res.body.completed, false)
})

test('PATCH /api/todos/:id returns 404 for an unknown todo', async () => {
  const res = await request(app)
    .patch('/api/todos/does-not-exist')
    .send({ title: 'Nope' })
  assert.equal(res.status, 404)
  assert.ok(res.body.error)
})

test('DELETE /api/todos/:id deletes a todo and returns 204', async () => {
  assert.ok(createdId)
  const res = await request(app).delete(`/api/todos/${createdId}`)
  assert.equal(res.status, 204)

  const list = await request(app).get('/api/todos')
  assert.equal(list.status, 200)
  assert.equal(list.body.length, 3)
  assert.ok(!list.body.some((todo) => todo.id === createdId))
})

test('DELETE /api/todos/:id returns 404 for an unknown todo', async () => {
  const res = await request(app).delete('/api/todos/does-not-exist')
  assert.equal(res.status, 404)
  assert.ok(res.body.error)
})
