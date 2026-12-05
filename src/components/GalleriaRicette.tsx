import { useId, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Ricetta } from '../services/spoonacular'
import './GalleriaRicette.scss'

function FotoRicetta({ src, prioritaria = false }: { src?: string; prioritaria?: boolean }) {
  const [errore, setErrore] = useState(false)

  if (!src || errore) {
    return <span className="galleria-ricette__segnaposto">Immagine non disponibile</span>
  }

  return (
    <img
      className="galleria-ricette__foto"
      src={src}
      alt=""
      loading={prioritaria ? 'eager' : 'lazy'}
      onError={() => setErrore(true)}
    />
  )
}

export default function GalleriaRicette({ ricette }: { ricette: Ricetta[] }) {
  const [idAttiva, setIdAttiva] = useState<number | null>(null)
  const titoloId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const origineRef = useRef<DOMRect | null>(null)
  const ricettaAttiva = ricette.find((ricetta) => ricetta.id === idAttiva)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!ricettaAttiva || !dialog) return

    if (!dialog.open) dialog.showModal()

    const origine = origineRef.current
    const riduciMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!origine || riduciMovimento) return

    const destinazione = dialog.getBoundingClientRect()
    const x = origine.left - destinazione.left
    const y = origine.top - destinazione.top
    const scalaX = origine.width / destinazione.width
    const scalaY = origine.height / destinazione.height

    const animazione = dialog.animate(
      [
        { transform: `translate(${x}px, ${y}px) scale(${scalaX}, ${scalaY})` },
        { transform: 'none' },
      ],
      { duration: 340, easing: 'cubic-bezier(.2, .75, .25, 1)' },
    )

    return () => animazione.cancel()
  }, [ricettaAttiva])

  if (ricette.length === 0) return null

  return (
    <div className="galleria-ricette">
      <ul className="galleria-ricette__griglia" aria-label="Ricette trovate">
        {ricette.map((ricetta) => (
          <li key={ricetta.id}>
            <button
              type="button"
              className="galleria-ricette__scheda"
              aria-haspopup="dialog"
              onClick={(event) => {
                origineRef.current = event.currentTarget.getBoundingClientRect()
                setIdAttiva(ricetta.id)
              }}
            >
              <FotoRicetta key={ricetta.image} src={ricetta.image} />
              <span className="galleria-ricette__didascalia">{ricetta.title}</span>
            </button>
          </li>
        ))}
      </ul>

      {ricettaAttiva && (
        <dialog
          ref={dialogRef}
          className="galleria-ricette__dialog"
          aria-labelledby={titoloId}
          onClose={() => setIdAttiva(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close()
          }}
        >
          <article className="galleria-ricette__anteprima">
            <button
              type="button"
              className="galleria-ricette__chiudi"
              aria-label="Chiudi anteprima"
              onClick={() => dialogRef.current?.close()}
            >
              <span aria-hidden="true">×</span>
            </button>

            <div className="galleria-ricette__copertina">
              <FotoRicetta key={ricettaAttiva.image} src={ricettaAttiva.image} prioritaria />
            </div>

            <div className="galleria-ricette__dettagli">
              <h2 id={titoloId}>{ricettaAttiva.title}</h2>

              {(ricettaAttiva.readyInMinutes != null || ricettaAttiva.servings != null) && (
                <p className="galleria-ricette__info">
                  {ricettaAttiva.readyInMinutes != null && (
                    <span>{ricettaAttiva.readyInMinutes} min</span>
                  )}
                  {ricettaAttiva.servings != null && (
                    <span>{ricettaAttiva.servings} porzioni</span>
                  )}
                </p>
              )}

              <Link className="galleria-ricette__apri" to={`/ricetta/${ricettaAttiva.id}`}>
                Apri ricetta <span aria-hidden="true">↗</span>
              </Link>

              {ricettaAttiva.sourceUrl && (
                <a
                  className="recipe-card__source"
                  href={ricettaAttiva.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Fonte: {ricettaAttiva.sourceName || 'Sito originale'}
                </a>
              )}

              {ricettaAttiva.license && (
                <p className="recipe-card__license">Licenza: {ricettaAttiva.license}</p>
              )}
            </div>
          </article>
        </dialog>
      )}
    </div>
  )
}
