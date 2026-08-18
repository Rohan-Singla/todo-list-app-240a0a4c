import { useCallback, useEffect, useState } from 'react'

const API = '/api/products'

/**
 * Tiny fetch helper scoped to the products API. Returns parsed JSON, or null
 * for responses with no body (e.g. 204 No Content from DELETE).
 */
async function request(path, { method = 'GET', body } = {}) {
  const res = await fetch(path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body,
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error ?? `${method} ${path} → ${res.status}`)
  }
  return res.status === 204 ? null : res.json()
}

/**
 * Manages the product catalog and its API interactions.
 *
 * Exposes { products, loading, error, addProduct, toggleStock, deleteProduct }.
 */
export default function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await request(API, { method: 'GET' })
      setProducts(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const addProduct = useCallback(async ({ name, price, inStock }) => {
    setLoading(true)
    setError(null)
    try {
      const created = await request(API, {
        method: 'POST',
        body: JSON.stringify({ name, price, inStock }),
      })
      setProducts((prev) => [...prev, created])
      return created
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const toggleStock = useCallback(
    async (id) => {
      const product = products.find((p) => p.id === id)
      if (!product) return

      setLoading(true)
      setError(null)
      try {
        const updated = await request(`${API}/${id}`, {
          method: 'PATCH',
          body: JSON.stringify({ inStock: !product.inStock }),
        })
        setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)))
        return updated
      } catch (err) {
        setError(err.message)
        throw err
      } finally {
        setLoading(false)
      }
    },
    [products]
  )

  const deleteProduct = useCallback(async (id) => {
    setLoading(true)
    setError(null)
    try {
      await request(`${API}/${id}`, { method: 'DELETE' })
      setProducts((prev) => prev.filter((p) => p.id !== id))
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return { products, loading, error, addProduct, toggleStock, deleteProduct }
}
