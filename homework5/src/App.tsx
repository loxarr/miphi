import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import type { Product } from './types'
import type { ProductResponse } from './types'
import Navigation from './components/Navigation'
import RequestState from './components/RequestState'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<'loading' | 'error' | 'ready'>('loading')
  const [favorites, setFavorites] = useState<number[]>([])
  useEffect(() => {
    async function load() {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=30')
        if (!response.ok) throw new Error(String(response.status))
        const data: ProductResponse = await response.json()
        setProducts(data.products)
        setStatus('ready')
      } catch {
        setStatus('error')
      }
    }
    load()
  }, [])
  function onToggle(id: number) {
    setFavorites((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
    )
  }
  const props = { products, favorites, onToggle }
  return (
    <>
      <Navigation count={favorites.length} />
      <main className="mx-auto max-w-6xl px-5 py-10">
        <Routes>
          <Route path="*" element={<NotFoundPage />} />
          {status === 'ready' ? (
            <>
              <Route path="/" element={<CatalogPage {...props} />} />
              <Route path="/favorites" element={<FavoritesPage {...props} />} />
              <Route
                path="/products/:id"
                element={<ProductPage {...props} />}
              />
            </>
          ) : (
            ['/', '/favorites', '/products/:id'].map((path) => (
              <Route
                key={path}
                path={path}
                element={<RequestState status={status} />}
              />
            ))
          )}
        </Routes>
      </main>
    </>
  )
}
