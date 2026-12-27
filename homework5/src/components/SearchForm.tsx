import { useState } from 'react'
export default function SearchForm({
  onSearch,
}: {
  onSearch: (query: string) => void
}) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  return (
    <form
      className="my-7"
      onSubmit={(event) => {
        event.preventDefault()
        const query = value.trim()
        if (!query) return setError('Введите название товара')
        if (query.length === 1) return setError('Введите минимум 2 символа')
        setError('')
        onSearch(query.toLowerCase())
      }}
    >
      <div className="flex rounded-xl bg-white p-2 shadow-sm">
        <input
          type="search"
          aria-label="Название товара"
          placeholder="Название товара"
          className="min-w-0 flex-1 px-3"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <button className="rounded-lg bg-indigo-700 px-6 py-3 font-semibold text-white hover:bg-indigo-800">
          Найти
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-red-700">
          {error}
        </p>
      )}
    </form>
  )
}
