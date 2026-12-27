import { useState } from 'react'
import type { ListProps } from '../types'
import SearchForm from '../components/SearchForm'
import ProductList from '../components/ProductList'

export default function CatalogPage(props: ListProps) {
  const [query, setQuery] = useState('')
  const matches = props.products.filter((product) =>
    product.title.toLowerCase().includes(query),
  )
  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight">Каталог товаров</h1>
      <SearchForm onSearch={setQuery} />
      {matches.length ? (
        <ProductList {...props} products={matches} />
      ) : (
        <p>Ничего не найдено</p>
      )}
    </>
  )
}
