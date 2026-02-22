import { useState } from 'react'
import './App.css'

const TOTAL_PAGES = 42

function App() {
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const statusRu = {
    Alive: 'Жив',
    Dead: 'Мёртв',
    unknown: 'Неизвестно'
  }

  const fetchCharacter = async () => {
    setLoading(true)
    setError(null)
    try {
      const page = Math.floor(Math.random() * TOTAL_PAGES) + 1
      const res = await fetch(`https://rickandmortyapi.com/api/character?page=${page}`)
      const data = await res.json()
      const chars = data.results
      const randomChar = chars[Math.floor(Math.random() * chars.length)]
      setCharacter(randomChar)
    } catch (err) {
      setError('Портал сломался. Попробуй ещё раз.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <div className="portal-ring portal-ring-1" />
      <div className="portal-ring portal-ring-2" />
      <div className="portal-ring portal-ring-3" />

      <header className="header">
        <h1>Кто твой персонаж из Рика и Морти?</h1>
        <p>Нажми на портал — узнай свою судьбу</p>
      </header>

      <div className="portal-area">
        <button
          className={`portal-btn ${loading ? 'spinning' : ''}`}
          onClick={fetchCharacter}
          disabled={loading}
          aria-label="Открыть портал"
        >
          <span className="portal-inner">
            <span className="portal-glow" />
          </span>
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      {character && !loading && (
        <div className="character-card">
          <div className={`status-badge status-${character.status.toLowerCase()}`}>
            {statusRu[character.status] || character.status}
          </div>
          <img
            src={character.image}
            alt={character.name}
            className="character-img"
          />
          <h2>{character.name}</h2>
          <div className="character-info">
            <p><span>Вид:</span> {character.species}</p>
            {character.type && <p><span>Тип:</span> {character.type}</p>}
            <p><span>Пол:</span> {character.gender}</p>
            <p><span>Родом из:</span> {character.origin?.name || '?'}</p>
            <p><span>Сейчас в:</span> {character.location?.name || '?'}</p>
            <p><span>Эпизодов:</span> {character.episode?.length || 0}</p>
          </div>
          <a
            href="https://rickandmortyapi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="api-link"
          >
            Rick and Morty API
          </a>
        </div>
      )}
    </div>
  )
}

export default App
