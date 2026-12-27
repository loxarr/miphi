import { Link, useParams } from 'react-router-dom'
import type { ListProps } from '../types'
import ProductCard from '../components/ProductCard'
export default function ProductPage({
  products,
  favorites,
  onToggle,
}: ListProps) {
  const { id } = useParams()
  const product = products.find((item) => String(item.id) === id)
  return (
    <div className="max-w-xl">
      <Link className="mb-6 inline-block text-indigo-700 underline" to="/">
        В каталог
      </Link>
      {product ? (
        <ProductCard
          product={product}
          selected={favorites.includes(product.id)}
          onToggle={onToggle}
        />
      ) : (
        <h1>Товар не найден</h1>
      )}
    </div>
  )
}
