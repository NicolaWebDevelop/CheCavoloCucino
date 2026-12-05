import { beforeEach, describe, expect, it, vi } from 'vitest'
import { caricaDettaglioRicetta, cercaRicette } from './spoonacular'

// Niente chiamate vere alla API: test veloci e senza consumare quota.
const { mockGet } = vi.hoisted(() => ({ mockGet: vi.fn() }))

vi.mock('axios', () => ({
  default: {
    create: () => ({ get: mockGet }),
    isAxiosError: () => false,
  },
}))

beforeEach(() => {
  mockGet.mockReset()
})

describe('servizio Spoonacular', () => {
  it('richiede ricette vegetariane e scarta quelle non vegetariane', async () => {
    mockGet.mockResolvedValueOnce({
      data: {
        results: [
          { id: 1, title: 'Pasta al pomodoro', vegetarian: true },
          { id: 2, title: 'Carbonara con guanciale', vegetarian: false },
        ],
        offset: 0,
        number: 2,
        totalResults: 2,
      },
    })

    const risultati = await cercaRicette(' pasta ')

    expect(risultati).toHaveLength(1)
    expect(risultati[0].id).toBe(1)
    expect(mockGet).toHaveBeenCalledWith(
      '/recipes/complexSearch',
      expect.objectContaining({
        params: expect.objectContaining({
          query: 'pasta',
          diet: 'vegetarian',
          addRecipeInformation: true,
        }),
      }),
    )
  })

  it('rifiuta un identificativo non numerico senza chiamare la API', async () => {
    await expect(caricaDettaglioRicetta('abc')).rejects.toThrow(
      'Identificativo della ricetta non valido.',
    )
    expect(mockGet).not.toHaveBeenCalled()
  })

  it('rifiuta il dettaglio di una ricetta non vegetariana', async () => {
    mockGet.mockResolvedValueOnce({
      data: { id: 2, title: 'Ricetta con carne', vegetarian: false },
    })

    await expect(caricaDettaglioRicetta('2')).rejects.toThrow(
      'Questa ricetta non è classificata come vegetariana.',
    )
  })
})
