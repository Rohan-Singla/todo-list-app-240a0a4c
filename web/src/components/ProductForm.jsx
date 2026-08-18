import { useState } from 'react'

const styles = {
  form: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    minWidth: 140,
    padding: '8px 12px',
    borderRadius: 7,
    border: '1px solid #232a32',
    background: '#14181d',
    color: '#e6eaef',
    fontSize: 15,
    outline: 'none',
  },
  price: {
    width: 110,
    padding: '8px 12px',
    borderRadius: 7,
    border: '1px solid #232a32',
    background: '#14181d',
    color: '#e6eaef',
    fontSize: 15,
    outline: 'none',
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    color: '#8b97a6',
    fontSize: 14,
    whiteSpace: 'nowrap',
  },
  button: {
    padding: '8px 14px',
    borderRadius: 7,
    border: 0,
    background: '#5b9dff',
    color: '#06101f',
    fontWeight: 600,
    cursor: 'pointer',
  },
  buttonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
}

export default function ProductForm({ onAdd }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [inStock, setInStock] = useState(true)

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedName = name.trim()
    const numericPrice = Number(price)
    if (!trimmedName) return
    if (price.trim() === '' || !Number.isFinite(numericPrice) || numericPrice < 0) return
    onAdd({ name: trimmedName, price: numericPrice, inStock })
    setName('')
    setPrice('')
    setInStock(true)
  }

  const numericPrice = Number(price)
  const disabled =
    name.trim() === '' ||
    price.trim() === '' ||
    !Number.isFinite(numericPrice) ||
    numericPrice < 0

  const buttonStyle = disabled
    ? { ...styles.button, ...styles.buttonDisabled }
    : styles.button

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Product name"
        aria-label="Product name"
        style={styles.input}
      />
      <input
        type="number"
        value={price}
        onChange={(event) => setPrice(event.target.value)}
        placeholder="Price"
        min="0"
        step="0.01"
        aria-label="Price"
        style={styles.price}
      />
      <label style={styles.checkboxLabel}>
        <input
          type="checkbox"
          checked={inStock}
          onChange={(event) => setInStock(event.target.checked)}
        />
        In stock
      </label>
      <button type="submit" disabled={disabled} style={buttonStyle}>Add</button>
    </form>
  )
}
