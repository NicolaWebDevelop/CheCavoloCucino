const API_PREFIX = '/api/spoonacular'

function jsonError(message, status) {
  return Response.json(
    { message },
    {
      status,
      headers: { 'Cache-Control': 'no-store' },
    },
  )
}

export default async function spoonacular(request) {
  if (request.method !== 'GET') {
    return jsonError('Metodo non consentito', 405)
  }

  const url = new URL(request.url)
  const path = url.pathname.startsWith(`${API_PREFIX}/`)
    ? url.pathname.slice(API_PREFIX.length)
    : ''

  const isSearch = path === '/recipes/complexSearch'
  const isDetail = /^\/recipes\/\d+\/information$/.test(path)

  if (!isSearch && !isDetail) {
    return jsonError('Risorsa non disponibile', 404)
  }

  const apiKey = process.env.SPOONACULAR_API_KEY?.trim()
  if (!apiKey) {
    return jsonError('Servizio ricette non configurato', 503)
  }

  const upstream = new URL(`https://api.spoonacular.com${path}`)

  if (isSearch) {
    const query = url.searchParams.get('query')?.trim() ?? ''
    if (query.length < 2 || query.length > 100) {
      return jsonError('Inserisci una ricerca tra 2 e 100 caratteri', 400)
    }

    upstream.searchParams.set('query', query)
    upstream.searchParams.set('diet', 'vegetarian')
    upstream.searchParams.set('number', '9')
    upstream.searchParams.set('addRecipeInformation', 'true')
  } else {
    upstream.searchParams.set('includeNutrition', 'false')
  }

  try {
    const result = await fetch(upstream, {
      method: 'GET',
      headers: {
        'x-api-key': apiKey,
        accept: 'application/json',
      },
      signal: AbortSignal.timeout(12000),
    })

    return new Response(await result.text(), {
      status: result.status,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    })
  } catch {
    return jsonError('Servizio ricette temporaneamente non disponibile', 502)
  }
}

export const config = {
  path: '/api/spoonacular/*',
}
