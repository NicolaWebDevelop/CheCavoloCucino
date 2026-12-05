import axios from 'axios'

export type Ricetta = {
  id: number
  title: string
  image?: string
  vegetarian: boolean
  readyInMinutes?: number
  servings?: number
  sourceName?: string
  sourceUrl?: string
  license?: string
}

type RispostaRicerca = {
  results: Ricetta[]
  offset: number
  number: number
  totalResults: number
}

const api = axios.create({
  baseURL: '/api/spoonacular',
  timeout: 15000,
})

export async function cercaRicette(
  query: string,
  signal?: AbortSignal,
): Promise<Ricetta[]> {
  const { data } = await api.get<RispostaRicerca>(
    '/recipes/complexSearch',
    {
      params: {
        query: query.trim(),
        diet: 'vegetarian',
        number: 9,
        addRecipeInformation: true,
      },
      signal,
    },
  )

  if (!Array.isArray(data.results)) {
    throw new Error(
      'Risposta non valida. Controlla che il proxy Vite sia attivo.',
    )
  }

  return data.results.filter(
    (ricetta) => ricetta.vegetarian === true,
  )
}

export function messaggioErrore(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status

    if (status === 401 || status === 403) {
      return 'Accesso non autorizzato. Controlla la chiave Spoonacular.'
    }

    if (status === 402) {
      return 'La quota disponibile su Spoonacular è esaurita.'
    }

    if (status === 429) {
      return 'Troppe richieste. Attendi qualche istante e riprova.'
    }

    if (error.code === 'ECONNABORTED') {
      return 'La ricerca sta impiegando troppo tempo. Riprova.'
    }

    return 'Impossibile caricare le ricette. Controlla la connessione e riprova.'
  }

  return error instanceof Error
    ? error.message
    : 'Si è verificato un errore durante la ricerca.'
}

export type Ingrediente = {
  id: number
  original: string
  name?: string
  image?: string | null
}

export type RicettaCompleta = Ricetta & {
  extendedIngredients?: Ingrediente[]
  analyzedInstructions?: {
    name?: string
    steps?: {
      number: number
      step: string
    }[]
  }[]
}

export async function caricaDettaglioRicetta(
  id: string,
  signal?: AbortSignal,
): Promise<RicettaCompleta> {
  if (!/^\d+$/.test(id)) {
    throw new Error('Identificativo della ricetta non valido.')
  }

  const { data } = await api.get<RicettaCompleta>(
    `/recipes/${id}/information`,
    {
      params: {
        includeNutrition: false,
      },
      signal,
    },
  )

  if (data.vegetarian !== true) {
    throw new Error(
      'Questa ricetta non è classificata come vegetariana.',
    )
  }

  return data
}
