import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import IngredienteItem from '../components/IngredienteItem'
import PreparazioneTablet from '../components/PreparazioneTablet'
import TimerCucina from '../pages/TimerCucina'
import Footer from '../components/Footer'
import Header from '../components/header'

import type { CSSProperties } from 'react'

import {
  scegliPatternRicetta,
  patternPreparazione,
} from '../utils/patternricetta'

import {
  caricaDettaglioRicetta,
  messaggioErrore,
} from '../services/spoonacular'

import type { RicettaCompleta } from '../services/spoonacular'

import './DettaglioRicetta.scss'

export default function DettaglioRicetta() {
  const { id } = useParams()

  // STATO RICETTA
  const [ricetta, setRicetta] = useState<RicettaCompleta | null>(
    null,
  )

  const [isLoading, setIsLoading] = useState(true)
  const [errore, setErrore] = useState('')

  // CARICAMENTO DATI DA SPOONACULAR
  useEffect(() => {
    const controller = new AbortController()

    setIsLoading(true)
    setErrore('')
    setRicetta(null)

    caricaDettaglioRicetta(id ?? '', controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setRicetta(data)
        }
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setErrore(messaggioErrore(error))
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      })

    return () => controller.abort()
  }, [id])

  // PASSAGGI DELLA PREPARAZIONE
  const passaggi =
    ricetta?.analyzedInstructions?.flatMap(
      (sezione) => sezione.steps ?? [],
    ) ?? []

  return (
    <div
      className="recipe-detail"
      aria-busy={isLoading}
    >

      {/* =====================================
          BACKGROUND 1
          TITOLO + FOTO + INGREDIENTI
      ===================================== */}


<div
  className="recipe-detail__intro"
  style={
    ricetta
      ? ({
          '--pattern-ricetta': `url("${scegliPatternRicetta(ricetta.title)}")`,
        } as CSSProperties)
      : undefined
  }
>
        {/* Header integrato: condivide il pattern dinamico della ricetta */}
        <Header />

        <div className="recipe-page container">

          {/* TORNA ALLE RICETTE */}
          <Link className="back-link" to="/">
            ← Torna alle ricette
          </Link>

          {/* CARICAMENTO */}
          {isLoading && (
            <p role="status">
              Caricamento della ricetta...
            </p>
          )}

          {/* ERRORE */}
          {errore && (
            <p
              className="message-error"
              role="alert"
            >
              {errore}
            </p>
          )}

          {/* CONTENUTO RICETTA */}
          {!isLoading && !errore && ricetta && (
            <>

              {/* INTESTAZIONE */}
              <header className="recipe-page__heading">

                <span className="recipe-card__badge">
                  Vegetariana
                </span>

                <h1>{ricetta.title}</h1>

                <p className="section-description">
                  {ricetta.readyInMinutes ?? '—'} minuti
                  {' · '}
                  {ricetta.servings ?? '—'} porzioni
                </p>

              </header>

              {/* IMMAGINE RICETTA */}
              {ricetta.image && (
                <img
                  className="recipe-page__image"
                  src={ricetta.image}
                  alt={ricetta.title}
                />
              )}

              {/* INGREDIENTI */}
              <section
                className="recipe-page__section"
                aria-labelledby="ingredients-title"
              >

                <h2 id="ingredients-title">
                  Ingredienti:
                </h2>

                {ricetta.extendedIngredients?.length ? (

                  <ul className="recipe-page__ingredients">

                    {ricetta.extendedIngredients.map(
                      (ingrediente, index) => (

                        <IngredienteItem
                          key={`${ricetta.id}-${ingrediente.id}-${index}`}
                          ingrediente={ingrediente}
                        />

                      ),
                    )}

                  </ul>

                ) : (

                  <p className="section-description">
                    Ingredienti non disponibili per questa ricetta.
                  </p>

                )}

              </section>

            </>
          )}

        </div>

        {/* Footer disponibile anche se la ricetta non si carica */}
        {(isLoading || errore || !ricetta) && <Footer />}
      </div>


      {/* =====================================
          BACKGROUND 2
          PREPARAZIONE + TIMER + CREDITI
      ===================================== */}

      {!isLoading && !errore && ricetta && (


<div
  className="recipe-detail__cooking"
  style={
    {
      '--pattern-preparazione': `url("${patternPreparazione}")`,
    } as CSSProperties
  }
>


          <div className="recipe-page container">

            {/* PREPARAZIONE */}
            <section
              className="recipe-page__section recipe-page__section--preparation"
              aria-labelledby="instructions-title"
            >

              <h2 id="instructions-title">
                Preparazione:
              </h2>

              {/* LAYOUT DUE COLONNE */}
              <div className="recipe-page__preparation-layout">

                {/* COLONNA SINISTRA */}
                <div className="recipe-page__preparation-content">

                  {passaggi.length > 0 ? (

                    <PreparazioneTablet
                      key={ricetta.id}
                      passaggi={passaggi}
                    />

                  ) : (

                    <p className="section-description">
                      I passaggi non sono disponibili nel catalogo.
                      Consulta la fonte originale per la preparazione.
                    </p>

                  )}

                </div>

                {/* COLONNA DESTRA: TIMER */}
                <TimerCucina
                  key={ricetta.id}
                  minutiIniziali={
                    ricetta.readyInMinutes ?? 20
                  }
                />

              </div>

            </section>


            {/* =====================================
                CREDITI E FONTI
            ===================================== */}

            <div className="recipe-page__credits">

              {ricetta.sourceUrl && (

                <a
                  href={ricetta.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Fonte: {
                    ricetta.sourceName || 'Sito originale'
                  } ↗
                </a>

              )}

              {ricetta.license && (
                <p>
                  Licenza: {ricetta.license}
                </p>
              )}

            </div>

          </div>

          {/* Il Footer condivide il background di Preparazione e Timer */}
          <Footer />

        </div>

      )}

    </div>
  )
}
