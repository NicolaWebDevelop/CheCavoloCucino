import { useEffect, useState } from 'react'
import {
  Link,
  Route,
  Routes,
  useLocation,
  useMatch,
} from 'react-router-dom'
import SearchBar from './components/BarraRicerca'
import Header from './components/header'
import Footer from './components/Footer'
import DettaglioRicetta from './pages/DettaglioRicetta'
import VideoSfondo from './components/VideoSfondo'
import {
  cercaRicette,
  messaggioErrore,
} from './services/spoonacular'
import type { Ricetta } from './services/spoonacular'
import './App.scss'

// true = versione video
// false = versione immagini
const USA_VIDEO = true

const passi = [
  {
    numero: '01',
    titolo: 'Cerca',
    testo:
      'Parti da un piatto che vuoi provare.',
  },
  {
    numero: '02',
    titolo: 'Lasciati ispirare',
    testo:
      'Esplora le ricette vegetariane e scegli quella che ti fa venire appetito.',
  },
  {
    numero: '03',
    titolo: 'Ai fornelli',
    testo:
      'Consulta gli ingredienti e segui la preparazione per portare la tua idea in tavola.',
  },
]

function App() {
  // Testo completo dell'input: resta visibile dopo la ricerca.
  const [query, setQuery] = useState('')
  const searchQuery = query.trim()
  const [ricette, setRicette] = useState<Ricetta[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [errore, setErrore] = useState('')
  const [mostraTop, setMostraTop] = useState(false)

  const location = useLocation()
  const paginaRicetta = useMatch('/ricetta/:id')

  const mostraLayoutEsterno =
    location.pathname !== '/' && !paginaRicetta

  useEffect(() => {
    if (location.hash) {
      const elemento = document.getElementById(
        location.hash.slice(1),
      )

      elemento?.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, location.hash, location.key])

  useEffect(() => {
    function aggiornaVisibilitaTop() {
      setMostraTop(window.scrollY > 300)
    }

    aggiornaVisibilitaTop()

    window.addEventListener('scroll', aggiornaVisibilitaTop, {
      passive: true,
    })

    return () => {
      window.removeEventListener(
        'scroll',
        aggiornaVisibilitaTop,
      )
    }
  }, [location.pathname, location.key])

  function handleQueryChange(valore: string) {
    if (valore === query) return

    setQuery(valore)
    setRicette([])
    setErrore('')
    setIsLoading(valore.trim().length >= 2)
  }

  useEffect(() => {
    if (searchQuery.length < 2) return

    const controller = new AbortController()

    const timer = window.setTimeout(async () => {
      try {
        const risultati = await cercaRicette(
          searchQuery,
          controller.signal,
        )

        if (!controller.signal.aborted) {
          setRicette(risultati)
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setErrore(messaggioErrore(error))
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }, 500)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [searchQuery])

  const home = (
    <>
      <div className="hero-background">
        <VideoSfondo
          attivo={USA_VIDEO}
          className="hero-background__video"
          src="https://cdn.pixabay.com/video/2020/03/05/33256-396487978_large.mp4"
          poster="https://cdn.pixabay.com/photo/2017/02/15/10/39/salad-2068217_1280.jpg"
        />

        <Header />

        <section
          className="hero"
          aria-labelledby="hero-title"
        >
          <div className="container">
            <span className="hero__badge">
              Ispirazione vegetariana, ogni giorno.
            </span>

            <h1 id="hero-title">
              Un ingrediente.
              <br />
              <span>Tante cose buone.</span>
            </h1>

            <p className="hero__description">
              Trova la risposta alla domanda “che cavolo
              cucino?”. Scopri ricette vegetariane e porta
              nuove idee in tavola.
            </p>

            <SearchBar
              query={query}
              onQueryChange={handleQueryChange}
              onSearch={() => {
                const risultati = document.getElementById(
                  'risultati-ricerca',
                )

                risultati?.focus({ preventScroll: true })

                risultati?.scrollIntoView({
                  block: 'start',
                })
              }}
            />

            <Link
              className="button"
              to="/#come-funziona"
            >
              Scopri come funziona
              <span aria-hidden="true">↓</span>
            </Link>
          </div>
        </section>
      </div>

      {searchQuery.length >= 2 && (
        <div className="recipes-background">
          <VideoSfondo
            attivo={USA_VIDEO}
            className="recipes-background__video"
            src="https://cdn.pixabay.com/video/2017/08/29/11633-231581061_large.mp4"
            poster="https://cdn.pixabay.com/photo/2016/11/23/18/31/pasta-1854245_1280.jpg"
          />

          <section
            id="risultati-ricerca"
            className="recipes-section container"
            tabIndex={-1}
            aria-labelledby="recipes-title"
            aria-busy={isLoading}
          >
            <h2
              id="recipes-title"
              className="search-results-badge"
            >
              Mostra ricerca: “{searchQuery}”
            </h2>

            {isLoading && (
              <p
                className="section-description"
                role="status"
              >
                Cerchiamo qualcosa di buono...
              </p>
            )}

            {!isLoading &&
              !errore &&
              ricette.length === 0 && (
                <p
                  className="section-description"
                  role="status"
                >
                  Nessuna CAVOLO di ricetta trovata. Prova un altro
                  termine.
                </p>
              )}

            {errore && (
              <p className="message-error" role="alert">
                {errore}
              </p>
            )}

            <div className="recipe-grid">
              {ricette.map((ricetta) => (
                <article
                  className="recipe-card"
                  key={ricetta.id}
                >
                  <Link
                    to={`/ricetta/${ricetta.id}`}
                    aria-label={`Apri la ricetta: ${ricetta.title}`}
                  >
                    {ricetta.image ? (
                      <img
                        className="recipe-card__image"
                        src={ricetta.image}
                        alt=""
                        width={312}
                        height={231}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="recipe-card__placeholder">
                        Immagine non disponibile
                      </div>
                    )}
                  </Link>

                  <div className="recipe-card__content">
                    <h3>{ricetta.title}</h3>

                    <Link
                      className="recipe-card__action"
                      to={`/ricetta/${ricetta.id}`}
                      aria-label={`Mostra ricetta: ${ricetta.title}`}
                    >
                      Mostra Ricetta
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      <div className="how-it-works-background">
        <VideoSfondo
          attivo={USA_VIDEO}
          className="how-it-works-background__video"
          src="https://cdn.pixabay.com/video/2017/03/08/8247-207598562_large.mp4"
          poster="https://cdn.pixabay.com/photo/2016/11/23/18/31/pasta-1854245_1280.jpg"
        />

        <section
          className="how-it-works container"
          id="come-funziona"
          aria-labelledby="how-title"
        >
          <h2 id="how-title">Dall’idea al piatto.</h2>

          <p className="section-description">
            Tre piccoli passi per trovare qualcosa di buono.
          </p>

          <div className="steps">
            {passi.map((passo) => (
              <article
                className="step"
                key={passo.numero}
              >
                <span className="step__number">
                  {passo.numero}
                </span>

                <h3>{passo.titolo}</h3>
                <p>{passo.testo}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Il Footer condivide lo stesso background di "Come funziona" */}
        <Footer />
      </div>
    </>
  )

  return (
    <div className="app">
      {mostraLayoutEsterno && <Header />}

      <main id="inizio">
        <Routes>
          <Route path="/" element={home} />


<Route
  path="/ricetta/:id"
  element={
    <div className="recipe-route">

      {/* SEZIONE CON BACKGROUND RICETTE */}
      <div className="recipe-page-background">
        <DettaglioRicetta />
      </div>

      {/* Nella pagina ricetta il Footer segue Preparazione e Timer,
          condividendone il pattern. */}
    </div>
  }
/>


          <Route
            path="*"
            element={
              <section className="recipes-section container">
                <h1>Pagina non trovata</h1>

                <Link className="button" to="/">
                  Torna alle ricette
                </Link>
              </section>
            }
          />
        </Routes>
      </main>

      {mostraLayoutEsterno && <Footer />}

      {mostraTop && (
        <button
          className="back-to-top"
          type="button"
          aria-label="Torna all’inizio della pagina"
          onClick={() => {
            const riduciMovimento = window.matchMedia(
              '(prefers-reduced-motion: reduce)',
            ).matches

            window.scrollTo({
              top: 0,
              behavior: riduciMovimento ? 'auto' : 'smooth',
            })
          }}
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      )}
    </div>
  )
}

export default App
