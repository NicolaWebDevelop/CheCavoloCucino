import { useEffect, useRef, useState } from 'react'
import './TimerCucina.scss'

type TimerCucinaProps = {
  minutiIniziali?: number
}

const normalizzaMinuti = (valore: number): number => {
  if (!Number.isFinite(valore)) return 20
  return Math.min(240, Math.max(1, Math.round(valore)))
}

function suonaAvviso() {
  try {
    const audio = new window.AudioContext()
    void audio.resume().catch(() => {})

    ;[880, 1100, 880].forEach((frequenza, indice) => {
      const oscillatore = audio.createOscillator()
      const volume = audio.createGain()
      const inizio = audio.currentTime + indice * 0.26

      oscillatore.type = 'sine'
      oscillatore.frequency.value = frequenza
      volume.gain.setValueAtTime(0.0001, inizio)
      volume.gain.exponentialRampToValueAtTime(0.2, inizio + 0.025)
      volume.gain.exponentialRampToValueAtTime(0.0001, inizio + 0.22)

      oscillatore.connect(volume)
      volume.connect(audio.destination)
      oscillatore.start(inizio)
      oscillatore.stop(inizio + 0.23)
    })

    window.setTimeout(() => {
      void audio.close().catch(() => {})
    }, 1200)
  } catch {
    // Anche se l'audio e' bloccato dal browser, resta l'avviso visivo.
  }
}

export default function TimerCucina({ minutiIniziali = 20 }: TimerCucinaProps) {
  const [minuti, setMinuti] = useState(() => normalizzaMinuti(minutiIniziali))
  const [secondiRimasti, setSecondiRimasti] = useState(
    () => normalizzaMinuti(minutiIniziali) * 60,
  )
  const [attivo, setAttivo] = useState(false)
  const [finito, setFinito] = useState(false)
  const scadenzaRef = useRef<number | null>(null)

  // Si aggiorna quando cambia la ricetta e quindi il suo tempo consigliato.
  useEffect(() => {
    const nuoviMinuti = normalizzaMinuti(minutiIniziali)
    scadenzaRef.current = null
    setAttivo(false)
    setFinito(false)
    setMinuti(nuoviMinuti)
    setSecondiRimasti(nuoviMinuti * 60)
  }, [minutiIniziali])

  useEffect(() => {
    if (!attivo) return

    const aggiorna = () => {
      if (scadenzaRef.current === null) return

      // Il timestamp evita che il timer perda il ritmo con il tab in background.
      const rimasti = Math.max(0, Math.ceil((scadenzaRef.current - Date.now()) / 1000))
      setSecondiRimasti(rimasti)

      if (rimasti === 0) {
        scadenzaRef.current = null
        setAttivo(false)
        setFinito(true)
        suonaAvviso()
      }
    }

    aggiorna()
    const intervallo = window.setInterval(aggiorna, 250)
    return () => window.clearInterval(intervallo)
  }, [attivo])

  const cambiaMinuti = (nuoviMinuti: number) => {
    const valore = normalizzaMinuti(nuoviMinuti)
    setMinuti(valore)
    setSecondiRimasti(valore * 60)
    setFinito(false)
  }

  const avvia = () => {
    const secondi = secondiRimasti > 0 ? secondiRimasti : minuti * 60
    setSecondiRimasti(secondi)
    scadenzaRef.current = Date.now() + secondi * 1000
    setFinito(false)
    setAttivo(true)
  }

  const pausa = () => {
    if (scadenzaRef.current !== null) {
      setSecondiRimasti(
        Math.max(0, Math.ceil((scadenzaRef.current - Date.now()) / 1000)),
      )
    }
    scadenzaRef.current = null
    setAttivo(false)
  }

  const resetta = () => {
    scadenzaRef.current = null
    setAttivo(false)
    setFinito(false)
    setSecondiRimasti(minuti * 60)
  }

  const tempoFormattato = `${String(Math.floor(secondiRimasti / 60)).padStart(2, '0')}:${String(secondiRimasti % 60).padStart(2, '0')}`
  const progresso = Math.round((secondiRimasti / (minuti * 60)) * 100)

  return (
    <section className="timer-cucina" aria-labelledby="timer-cucina-titolo">
      <div className="timer-cucina__intestazione">
        <span className="timer-cucina__icona" aria-hidden="true">⏱️</span>
        <div>
          <h2 id="timer-cucina-titolo">Timer da cucina</h2>
          <p>Il tempo giusto, senza perdere di vista la ricetta.</p>
        </div>
      </div>

      <div className="timer-cucina__impostazioni">
        <label htmlFor="timer-cucina-minuti">Durata (minuti)</label>
        <div className="timer-cucina__selettore">
          <button type="button" onClick={() => cambiaMinuti(minuti - 1)} disabled={attivo || minuti <= 1} aria-label="Togli un minuto">−</button>
          <input
            id="timer-cucina-minuti"
            type="number"
            min={1}
            max={240}
            step={1}
            value={minuti}
            disabled={attivo}
            onChange={(evento) => {
              if (evento.target.value !== '') cambiaMinuti(Number(evento.target.value))
            }}
          />
          <button type="button" onClick={() => cambiaMinuti(minuti + 1)} disabled={attivo || minuti >= 240} aria-label="Aggiungi un minuto">+</button>
        </div>
      </div>

      <output className="timer-cucina__display" aria-label={`Tempo rimanente ${tempoFormattato}`}>
        {tempoFormattato}
      </output>

      <div className="timer-cucina__barra" role="progressbar" aria-label="Tempo rimanente" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progresso}>
        <div style={{ width: `${progresso}%` }} />
      </div>

      <div className="timer-cucina__azioni">
        {attivo ? (
          <button type="button" className="timer-cucina__principale" onClick={pausa}>⏸ Pausa</button>
        ) : (
          <button type="button" className="timer-cucina__principale" onClick={avvia}>
            ▶ {secondiRimasti < minuti * 60 && secondiRimasti > 0 ? 'Riprendi' : 'Avvia'}
          </button>
        )}
        <button type="button" className="timer-cucina__secondario" onClick={resetta}>↻ Reset</button>
      </div>

      {finito && (
        <p className="timer-cucina__avviso" role="alert">
          🔔 Tempo scaduto! Controlla la tua preparazione.
        </p>
      )}
    </section>
  )
}
