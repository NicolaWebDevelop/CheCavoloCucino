import { useId, useRef } from 'react'
import './BarraRicerca.scss'

type SearchBarProps = {
  query: string
  onQueryChange: (query: string) => void
  onSearch: () => void
}

export default function SearchBar({
  query,
  onQueryChange,
  onSearch,
}: SearchBarProps) {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)

  const cancellaRicerca = () => {
    onQueryChange('')
    inputRef.current?.focus()
  }

  return (
    <form
      className="search-bar"
      role="search"
      aria-label="Ricerca ricette vegetariane"
      onSubmit={(event) => {
        event.preventDefault()

        if (query.trim().length >= 2) {
          onSearch()
        }
      }}
    >
      <label htmlFor={inputId}>Che cosa ti va di cucinare?</label>

      <div className="search-bar__controls">
        <div className="search-bar__field">
          <input
            ref={inputRef}
            id={inputId}
            name="query"
            type="search"
            placeholder="Es. pasta, risotto, tofu..."
            value={query}
            maxLength={100}
            onChange={(event) => onQueryChange(event.target.value)}
          />

          {query.length > 0 && (
            <button
              className="search-bar__clear"
              type="button"
              onClick={cancellaRicerca}
              aria-label="Cancella la ricerca e ricomincia"
              title="Nuova ricerca"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        <button
          className="search-bar__submit"
          type="submit"
          disabled={query.trim().length < 2}
        >
          Cerca ricette
        </button>
      </div>
    </form>
  )
}
