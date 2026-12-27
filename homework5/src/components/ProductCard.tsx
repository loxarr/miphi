import { Link } from 'react-router-dom'
import type { Product } from '../types'
interface Props {
  product: Product
  selected: boolean
  onToggle: (id: number) => void
}
export default function ProductCard({ product, selected, onToggle }: Props) {
  return (
    <article className="flex min-h-56 flex-col rounded-2xl border border-stone-200 bg-white p-6">
      <p className="text-sm font-medium tracking-wide text-indigo-700">
        {product.category}
      </p>
      <h2 className="mt-3 mb-8 text-xl font-semibold">
        <Link className="hover:underline" to={'/products/' + product.id}>
          {product.title}
        </Link>
      </h2>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
        <strong className="text-2xl">{product.price}</strong>
        <button
          className={
            selected
              ? 'rounded-full bg-indigo-700 px-4 py-2 text-sm text-white'
              : 'rounded-full bg-indigo-50 px-4 py-2 text-sm text-indigo-800 hover:bg-indigo-100'
          }
          onClick={() => onToggle(product.id)}
        >
          {selected ? '♥ Убрать из избранного' : '♡ В избранное'}
        </button>
      </div>
    </article>
  )
}
