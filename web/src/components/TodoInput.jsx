import { useState } from 'react'

const styles = {
  form: {
    display: 'flex',
    gap: 8,
  },
  input: {
    flex: 1,
    minWidth: 0,
    padding: '8px 12px',
    borderRadius: 7,
    border: '1px solid #232a32',
    background: '#14181d',
    color: '#e6eaef',
    fontSize: 15,
    outline: 'none',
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

export default function TodoInput({ onAdd }) {
  const [value, setValue] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setValue('')
  }

  const disabled = value.trim() === ''
  const buttonStyle = disabled
    ? { ...styles.button, ...styles.buttonDisabled }
    : styles.button

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Add a todo…"
        aria-label="Todo text"
        style={styles.input}
      />
      <button type="submit" disabled={disabled} style={buttonStyle}>Add</button>
    </form>
  )
}
