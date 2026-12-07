import { NavLink } from 'react-router-dom'
import logo from '../assets/logo.svg'
import './Header.scss'

function Header() {
  return (
    <header className="header">
      <img className="header__logo" src={logo} alt="Logo Kasa" />
      <nav className="header__nav">
        <NavLink className="header__nav-link" to="/">
          Accueil
        </NavLink>
        <NavLink className="header__nav-link" to="/a-propos">
          A propos
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
