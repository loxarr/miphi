import { NavLink } from 'react-router-dom'
export default function Navigation({ count }: { count: number }) {
  return (
    <header className="border-b border-stone-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-5 text-sm font-medium sm:gap-8">
        <span className="mr-auto text-xl font-black text-indigo-700">
          Полка
        </span>
        <NavLink className="aria-[current=page]:text-indigo-700" to="/">
          Каталог
        </NavLink>
        <NavLink
          className="aria-[current=page]:text-indigo-700"
          to="/favorites"
        >
          Избранное ({count})
        </NavLink>
      </nav>
    </header>
  )
}
