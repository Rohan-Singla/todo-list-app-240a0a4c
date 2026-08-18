import ProductForm from '../components/ProductForm'
import ProductList from '../components/ProductList'
import useProducts from '../hooks/useProducts'

export const route = '/products'
export const title = 'Products'

export default function Products() {
  const { products, loading, error, addProduct, toggleStock, deleteProduct } = useProducts()

  return (
    <div className="stack">
      <h1>Products</h1>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p role="alert" style={{ color: '#ef4444' }}>
          {error}
        </p>
      ) : (
        <>
          <ProductForm onAdd={addProduct} />
          <ProductList
            products={products}
            onToggleStock={toggleStock}
            onDelete={deleteProduct}
          />
        </>
      )}
    </div>
  )
}
