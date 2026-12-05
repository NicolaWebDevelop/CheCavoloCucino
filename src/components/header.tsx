import { Link } from 'react-router-dom'
import logoCavolo from '../assets/LogoCavoloinCucina.png'
import './header.scss'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__content">
        <Link className="brand" to="/">
          <img
            className="brand__logo"
            src={logoCavolo}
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