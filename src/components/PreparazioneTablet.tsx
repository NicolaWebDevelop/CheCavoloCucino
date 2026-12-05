import { useState } from 'react'
import './PreparazioneTablet.scss'

type PreparazioneTabletProps = {
  passaggi: { step: string }[]
}

export default function PreparazioneTablet({
  passaggi,
}: PreparazioneTabletProps) {
  const [indice, setIndice] = useState(0)

  const attivo = Math.min(indice, passaggi.length - 1)
  const passaggio = passaggi[attivo]

  if (!passaggio) return null

  return (
    <div className="preparation-tablet">
      <div className="preparation-tablet__topbar">
        <span
          className="preparation-tablet__camera"
          aria-hidden="true"
        />

        <span>Ai fornelli</span>

        <span aria-live="polite" aria-atomic="true">
          {attivo + 1} di {passaggi.length}
        </span>
      </div>

      <progress
        value={attivo + 1}
        max={passaggi.length}
        aria-label="Avanzamento dei passaggi"
      />

      <div
        key={attivo}
        className="preparation-tablet__screen"
        role="region"
        aria-label="Istruzioni del passaggio"
        tabIndex={0}
      >
        <h3>Passaggio {attivo + 1}</h3>
        <p>{passaggio.step}</p>
      </div>

      <div className="preparation-tablet__controls">
        <button
          type="button"
          disabled={attivo === 0}
          onClick={() => setIndice(attivo - 1)}
        >
          ← Indietro
        </button>

       <button
  type="button"
  className={
    attivo === passaggi.length - 1
      ? 'preparation-tablet__complete'
      : undefined
  }
  disabled={attivo === passaggi.length - 1}
  onClick={() => setIndice(attivo + 1)}
>
  {attivo === passaggi.length - 1
    ? 'Buon Appetito 🍽️'
    : 'Avanti →'}
</button>
      </div>
    </div>
  )
}