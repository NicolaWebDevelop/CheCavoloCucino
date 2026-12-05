import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import SearchBar from './BarraRicerca'

describe('BarraRicerca', () => {
  it('cerca premendo Invio e permette di cancellare il testo', async () => {
    const utente = userEvent.setup()
    const onSearch = vi.fn()

    function TestBar() {
      const [query, setQuery] = useState('')
      return (
        <SearchBar
          query={query}
          onQueryChange={setQuery}
          onSearch={onSearch}
        />
      )
    }

    render(<TestBar />)

    const campo = screen.getByRole('searchbox', {
      name: /Che cosa ti va di cucinare/i,
    })
    expect(screen.getByRole('button', { name: /Cerca ricette/i })).toBeDisabled()

    await utente.type(campo, 'pasta{enter}')
    expect(onSearch).toHaveBeenCalledTimes(1)
    expect(campo).toHaveValue('pasta')

    await utente.click(
      screen.getByRole('button', { name: /Cancella la ricerca e ricomincia/i }),
    )
    expect(campo).toHaveValue('')
    expect(screen.getByRole('button', { name: /Cerca ricette/i })).toBeDisabled()
  })
})
