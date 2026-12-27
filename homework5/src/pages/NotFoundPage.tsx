import { Link } from 'react-router-dom'
export default function NotFoundPage() {
  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">Маршрут не найден</h1>
      <Link className="text-indigo-700 underline" to="/">
        В каталог
      </Link>
    </>
  )
}
