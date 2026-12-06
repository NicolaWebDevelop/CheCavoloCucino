import { Link } from 'react-router-dom'
import logoCavolo from '../assets/LogoCavoloinCucina.png'
import './header.scss'

// Netlify Image CDN riduce il peso del logo senza cambiare l'immagine originale.
const logoNetlify = `/.netlify/images?url=${encodeURIComponent(logoCavolo)}&w=144&q=76`

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__content">
        <Link className="brand" to="/">
          <img
            className="brand__logo"
            src={import.meta.env.PROD ? logoNetlify : logoCavolo}
            decoding="async"
            onError={(event) => {
              const immagine = event.currentTarget
              if (immagine.getAttribute('src') !== logoCavolo) {
                immagine.src = logoCavolo
              }
            }}
            alt="Cosa Cavolo Cucino? – Home"
            width={72}
            height={72}
          />
        </Link>

        <Link className="navigation-link" to="/#come-funziona">
          Come funziona
        </Link>
      </div>
    </header>
  )
}