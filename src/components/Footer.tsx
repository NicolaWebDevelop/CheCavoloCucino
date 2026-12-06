import { useRef } from 'react'
import './Footer.scss'

export default function Footer() {
  const copyrightDialogRef = useRef<HTMLDialogElement>(null)

  const apriInformazioni = () => {
    const dialog = copyrightDialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }

  return (
    <footer className="site-footer">
      <div className="site-footer__glass">
        <p>
          Realizzato con tanto amore ❤️ e un po’ di codice 💻{' '}
          <br className="site-footer__mobile-break" />
          <a
            className="site-footer__author"
            href="https://webnicoladesign.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            © 2025 WebNicolaDesign
          </a>
        </p>

        <p>
          <button
            type="button"
            className="site-footer__copyright-trigger"
            aria-haspopup="dialog"
            aria-controls="copyright-info-dialog"
            onClick={apriInformazioni}
          >
            Tutti i diritti riservati.
          </button>
        </p>

        <p>
          Servizio API da{' '}
          <a
            href="https://www.spoonacular.com/food-api"
            target="_blank"
            rel="noopener noreferrer"
          >
            Spoonacular
          </a>
          .
        </p>
      </div>

      <dialog
        ref={copyrightDialogRef}
        id="copyright-info-dialog"
        className="copyright-dialog"
        aria-labelledby="copyright-dialog-title"
        aria-describedby="copyright-dialog-description"
        onClick={(evento) => {
          if (evento.target === evento.currentTarget) {
            evento.currentTarget.close()
          }
        }}
      >
        <div className="copyright-dialog__content">
          <button
            type="button"
            className="copyright-dialog__close"
            aria-label="Chiudi informazioni sui diritti"
            onClick={() => copyrightDialogRef.current?.close()}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          <span className="copyright-dialog__symbol" aria-hidden="true">©</span>
          <h2 id="copyright-dialog-title">Diritti</h2>
          <p id="copyright-dialog-description">
            Cosa Cavolo Cucino? è un progetto WebNicolaDesign.
            L'interfaccia e i contenuti originali del sito sono tutelati
            secondo le norme applicabili sul diritto d'autore.
          </p>
          <p>
            Ricette, dati, immagini e risorse di terze parti restano soggetti
            ai diritti e alle licenze dei rispettivi titolari.
          </p>
          <button
            type="button"
            className="copyright-dialog__action"
            onClick={() => copyrightDialogRef.current?.close()}
          >
            Ho capito
          </button>
        </div>
      </dialog>
    </footer>
  )
}
