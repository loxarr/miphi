import type { ListProps } from '../types'
import ProductCard from './ProductCard'
export default function ProductList({
  products,
  favorites,
  onToggle,
}: ListProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          selected={favorites.includes(product.id)}
          onToggle={onToggle}
        />
      ))}
    </div>
  )
}
