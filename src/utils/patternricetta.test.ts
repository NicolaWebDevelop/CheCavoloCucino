import { describe, expect, it } from 'vitest'
import { categoriaPatternRicetta, scegliPatternRicetta } from './patternricetta'

describe('scelta del pattern delle ricette', () => {
  it('dà precedenza alle categorie specifiche', () => {
    expect(categoriaPatternRicetta('Lasagne vegetariane')).toBe('lasagne')
    expect(categoriaPatternRicetta('Risotto ai funghi')).toBe('risotto')
  })

  it('riconosce pasta e tofu', () => {
    expect(categoriaPatternRicetta('Spaghetti al pomodoro')).toBe('pasta')
    expect(categoriaPatternRicetta('Tofu croccante')).toBe('tofu')
  })

  it('usa il fallback generico per titoli sconosciuti', () => {
    expect(categoriaPatternRicetta('Una sorpresa del giorno')).toBe('generico')
    expect(scegliPatternRicetta('Una sorpresa del giorno')).toBeTruthy()
  })
})
