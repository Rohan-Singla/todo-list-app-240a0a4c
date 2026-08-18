const styles = {
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 0',
    borderBottom: '1px solid #232a32',
  },
  name: {
    flex: 1,
  },
  price: {
    fontVariantNumeric: 'tabular-nums',
    color: '#8b97a6',
  },
  stock: {
    border: 0,
    borderRadius: 999,
    padding: '4px 10px',
    fontWeight: 600,
    fontSize: 12,
    cursor: 'pointer',
  },
  inStock: {
    background: '#123a22',
    color: '#5dd39e',
  },
  outOfStock: {
    background: '#3a1216',
    color: '#f28b82',
  },
  deleteButton: {
    cursor: 'pointer',
    border: 'none',
    background: 'transparent',
    color: '#dc2626',
    fontSize: 14,
  },
  empty: {
    color: '#8b97a6',
  },
}

export default function ProductList({ products = [], onToggleStock, onDelete }) {
  if (!products || products.length === 0) {
    return <p style={styles.empty}>No products yet.</p>
  }

  return (
    <ul style={styles.list}>
      {products.map((product) => (
        <li key={product.id} style={styles.item}>
          <span style={styles.name}>{product.name}</span>
          <span style={styles.price}>${Number(product.price).toFixed(2)}</span>
          <button
            type="button"
            onClick={() => onToggleStock(product.id)}
            style={{ ...styles.stock, ...(product.inStock ? styles.inStock : styles.outOfStock) }}
            aria-label={`Toggle stock for ${product.name}`}
          >
            {product.inStock ? 'In stock' : 'Out of stock'}
          </button>
          <button
            type="button"
            onClick={() => onDelete(product.id)}
            style={styles.deleteButton}
            aria-label={`Delete ${product.name}`}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  )
}
