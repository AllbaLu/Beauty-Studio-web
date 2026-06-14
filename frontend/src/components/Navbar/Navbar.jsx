import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'

const navItems = [
  { label: 'Inicio', path: '/' },
  { label: 'Servicios', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Reseñas', path: '/blog' },
  { label: 'Consejos', path: '/blog' },
  { label: 'Agendar Cita', path: '/contact' },
  { label: 'Contacto', path: '/contact' },
]

export default function Navbar() {
  const [hasScrolled, setHasScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setHasScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-navbar ${hasScrolled ? 'sticky' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span>Studio</span>
          <strong>Élégance</strong>
        </Link>
        <button className="navbar-toggle" onClick={() => setMenuOpen((prev) => !prev)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
        <nav className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.path + item.label}
              to={item.path}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-outline-light nav-primary" onClick={() => setMenuOpen(false)}>
            Reservar Ahora
          </Link>
        </nav>
      </div>
    </header>
  )
}
