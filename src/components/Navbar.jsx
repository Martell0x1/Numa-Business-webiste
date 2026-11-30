import { useState, useCallback, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './Navbar.css'

const LOGO_SRC = `${import.meta.env.BASE_URL}assets/numa.jpeg`

const NAV_LINKS = [
  { key: 'home', label: 'Home', to: '/' },
  { key: 'how-it-works', label: 'How It Works', to: '/#how-it-works' },
  { key: 'features', label: 'Features', to: '/#features' },
  { key: 'about', label: 'About', to: '/about' },
  { key: 'contact', label: 'Contact', to: '/#contact' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  const closeMenu = useCallback(() => {
    setIsOpen(false)
  }, [])

  const toggleMenu = useCallback(() => {
    setIsOpen((prev) => !prev)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Close drawer when crossing back to desktop layout
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 921px)')
    const onChange = (e) => {
      if (e.matches) setIsOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!location.hash) return undefined
    const id = location.hash.replace('#', '')
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [location.pathname, location.hash])

  return (
    <nav
      className={`navbar ${scrolled ? 'is-scrolled' : ''} ${isOpen ? 'is-menu-open' : ''}`}
      aria-label="Main navigation"
    >
      {/* Surface holds blur; mobile panel is a sibling so position:fixed can use the viewport */}
      <div className="navbar-surface">
        <div className="navbar-inner container">
          <div className="navbar-brand">
            <Link to="/" className="logo-link" aria-label="Numa Home" onClick={closeMenu}>
              <img src={LOGO_SRC} alt="Numa" className="logo-img" width="120" height="40" />
            </Link>
          </div>

          <div className="navbar-desktop">
            <ul className="nav-list">
              {NAV_LINKS.map((link) => (
                <li key={link.key} className="nav-item">
                  {link.to.startsWith('/#') || link.to === '/' ? (
                    <Link
                      className={`nav-link ${
                        link.to === '/' && location.pathname === '/' && !location.hash
                          ? 'is-open'
                          : ''
                      }`}
                      to={link.to}
                      onClick={closeMenu}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <NavLink
                      className={({ isActive }) => `nav-link ${isActive ? 'is-open' : ''}`}
                      to={link.to}
                      onClick={closeMenu}
                    >
                      {link.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn btn--primary cta-btn" onClick={closeMenu}>
              Meet the team
            </Link>
          </div>

          <button
            type="button"
            className={`navbar-toggle ${isOpen ? 'is-open' : ''}`}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="navbar-mobile-menu"
            onClick={toggleMenu}
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
        </div>
      </div>

      <div
        id="navbar-mobile-menu"
        className={`navbar-mobile ${isOpen ? 'is-open' : ''}`}
        role="navigation"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
      >
        <div className="navbar-mobile-inner container">
          <ul className="mobile-list">
            {NAV_LINKS.map((link) => (
              <li key={link.key} className="mobile-item">
                <Link className="mobile-link" to={link.to} onClick={closeMenu}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mobile-item cta-item">
              <Link to="/about" className="btn btn--primary" onClick={closeMenu}>
                Meet the team
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {isOpen ? (
        <button
          type="button"
          className="navbar-backdrop"
          aria-label="Close menu"
          onClick={closeMenu}
        />
      ) : null}
    </nav>
  )
}

export default Navbar
