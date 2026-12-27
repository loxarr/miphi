export interface Product {
  id: number
  title: string
  category: string
  price: number
}

export interface ProductResponse {
  products: Product[]
}

export interface ListProps {
  products: Product[]
  favorites: number[]
  onToggle: (id: number) => void
}
