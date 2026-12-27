import type { ListProps } from '../types'
import ProductList from '../components/ProductList'
export default function FavoritesPage(props: ListProps) {
  const items = props.products.filter((product) =>
    props.favorites.includes(product.id),
  )
  return (
    <>
      <h1 className="mb-7 text-4xl font-bold">Избранное</h1>
      {items.length ? (
        <ProductList {...props} products={items} />
      ) : (
        <p>В избранном пока ничего нет</p>
      )}
    </>
  )
}
