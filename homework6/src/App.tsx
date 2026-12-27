import * as React from 'react'
import { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

type Movie = { id: number, title: string }

async function request<T>(options?: RequestInit): Promise<T> {
  const response = await fetch('/api/movies', options)
  if (!response.ok) throw new Error(String(response.status))
  return response.json()
}

function MovieForm({ add }: { add: (movie: Movie) => void }) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!title.trim()) return setError('Введите название фильма')
    setBusy(true)
    setError('')
    try {
      const movie = await request<Movie>({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      })
      add(movie)
      setTitle('')
    } catch {
      setError('Не удалось добавить фильм. Повторите отправку.')
    } finally {
      setBusy(false)
    }
  }

  return <form onSubmit={submit}>
    <label htmlFor="title">Название фильма</label>
    <div><input id="title" disabled={busy} value={title}
      onChange={event => setTitle(event.target.value)} />
      <button disabled={busy}>Добавить</button></div>
    {error && <p role="alert">{error}</p>}
  </form>
}

function MovieList({ movies }: { movies: Movie[] }) {
  const [query, setQuery] = useState('')
  if (!movies.length) return <p>Пока нет фильмов</p>
  const results = movies.filter(movie =>
    movie.title.toLowerCase().includes(query.trim().toLowerCase()))
  return <>
    <input type="search" placeholder="Поиск по названию" aria-label="Поиск"
      value={query} onChange={event => setQuery(event.target.value)} />
    {results.length ? <ul>{results.map(movie =>
      <li key={movie.id}>{movie.title}</li>)}</ul> : <p>Ничего не найдено</p>}
  </>
}

function App() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)

  async function load() {
    setLoading(true)
    setFailed(false)
    try {
      setMovies(await request<Movie[]>())
    } catch {
      setFailed(true)
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => { void load() }, [])

  return <main>
    <h1>Кинополка</h1>
    {loading ? <p>Загрузка…</p> : failed ?
      <p role="alert">Не удалось загрузить фильмы. <button onClick={load}>Повторить</button></p> :
      <>
        <MovieForm add={movie => setMovies(previous =>
          [...previous.filter(item => item.id !== movie.id), movie])} />
        <MovieList key={movies.length} movies={movies} />
      </>}
  </main>
}

createRoot(document.getElementById('root')!).render(<App />)
