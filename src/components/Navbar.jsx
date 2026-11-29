import { useState, useCallback, useEffect, useRef } from 'react'
import './Navbar.css'

const LOGO_SRC = `${import.meta.env.BASE_URL}assets/numa.jpeg`

const NAV_LINKS = [
  { key: 'home', label: 'Home', href: '#hero' },
  { key: 'how-it-works', label: 'How It Works', href: '#how-it-works' },
  { key: 'features', label: 'Features', href: '#features' },
  { key: 'about', label: 'About', href: '#about', hasDropdown: true },
  { key: 'contact', label: 'Contact', href: '#contact' },
]

const ABOUT_GROUPS = [
  {
    title: 'Our Story',
    description:
      'Numa began as a question: how can intelligent technology watch over an infant with the same attentiveness as a parent, without ever feeling intrusive?',
    items: [
      { label: 'What is Numa?', desc: 'An integrated infant-monitoring ecosystem built around a smart wearable and intelligent vision.', href: '#about' },
      { label: 'Why we started', desc: 'To give parents continuous, reassuring insight into their baby’s wellbeing.', href: '#about' },
      { label: 'Vision and mission', desc: 'To make thoughtful, responsible infant monitoring available to every family.', href: '#about' },
    ],
  },
  {
    title: 'Our Technology',
    description:
      'Hardware and intelligence working together at the edge, so monitoring stays fast, private, and always on.',
    items: [
      { label: 'Smart wearable bracelet', desc: 'Continuous heart-rate, temperature, and audio sensing on a soft infant band.', href: '#introducing' },
      { label: 'Edge AI', desc: 'Sensor processing happens locally on the device for low latency and privacy.', href: '#how-it-works' },
      { label: 'Computer vision', desc: 'Sleep positioning, movement, and activity analysis from intelligent vision.', href: '#features' },
      { label: 'Early-warning engine', desc: 'Intelligent monitoring that surfaces meaningful patterns before they become concerns.', href: '#features' },
    ],
  },
  {
    title: 'Our Approach',
    description:
      'Multimodal, continuous, and always centered on the parent’s need to know their baby is safe.',
    items: [
      { label: 'Multimodal monitoring', desc: 'Heart rate, temperature, audio, movement, and sleep positioning in one view.', href: '#features' },
      { label: 'Continuous observation', desc: 'Always-on sensing with intelligent filtering so nothing important is missed.', href: '#how-it-works' },
      { label: 'Intelligent alerts', desc: 'Context-aware notifications that reduce noise and surface what matters.', href: '#features' },
      { label: 'Parent-centered care', desc: 'Designed around the real routines and concerns of parents.', href: '#about' },
    ],
  },
  {
    title: 'Safety & Privacy',
    description:
      'Responsible AI and privacy-conscious design are non-negotiable when monitoring an infant.',
    items: [
      { label: 'Data protection', desc: 'Encrypted storage and strict access controls for all infant data.', href: '#about' },
      { label: 'Secure communication', desc: 'End-to-end encrypted transmission between device and parent app.', href: '#about' },
      { label: 'Responsible AI', desc: 'Transparent models with clear limitations; alerts support, never replace, parental judgment.', href: '#about' },
      { label: 'Privacy-conscious monitoring', desc: 'Local processing by default; video and audio never leave the home without consent.', href: '#about' },
    ],
  },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false)
  const [desktopAboutOpen, setDesktopAboutOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)
  const dropdownRef = useRef(null)
  const triggerRef = useRef(null)
  const aboutCloseTimer = useRef(null)

  const closeMenu = useCallback(() => {
    setIsOpen(false)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
        setDesktopAboutOpen(false)
        setMobileAboutOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const onClick = (e) => {
      if (
        desktopAboutOpen &&
        navRef.current &&
        !navRef.current.contains(e.target)
      ) {
        setDesktopAboutOpen(false)
      }
    }
    window.addEventListener('mousedown', onClick)
    return () => window.removeEventListener('mousedown', onClick)
  }, [desktopAboutOpen])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const openAbout = () => {
    clearTimeout(aboutCloseTimer.current)
    setDesktopAboutOpen(true)
  }

  const scheduleCloseAbout = () => {
    clearTimeout(aboutCloseTimer.current)
    aboutCloseTimer.current = setTimeout(() => setDesktopAboutOpen(false), 160)
  }

  const toggleDesktopAbout = () => setDesktopAboutOpen((prev) => !prev)
  const toggleMobileAbout = () => setMobileAboutOpen((prev) => !prev)

  return (
    <nav
      className={`navbar ${scrolled ? 'is-scrolled' : ''} ${isOpen ? 'is-menu-open' : ''}`}
      ref={navRef}
      aria-label="Main navigation"
    >
      <div className="navbar-inner container">
        <div className="navbar-brand">
          <a href="#hero" className="logo-link" aria-label="Numa Home">
            <img src={LOGO_SRC} alt="Numa" className="logo-img" width="120" height="40" />
          </a>
        </div>

        <div className="navbar-desktop">
          <ul className="nav-list">
            {NAV_LINKS.map((link) => {
              if (link.key === 'about') {
                return (
                  <li
                    key={link.key}
                    className="nav-item dropdown"
                    onMouseEnter={openAbout}
                    onMouseLeave={scheduleCloseAbout}
                  >
                    <button
                      ref={triggerRef}
                      className={`nav-link ${desktopAboutOpen ? 'is-open' : ''}`}
                      aria-haspopup="true"
                      aria-expanded={desktopAboutOpen}
                      aria-controls="about-mega-menu"
                      onClick={toggleDesktopAbout}
                    >
                      {link.label}
                      <span className="dropdown-arrow" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 6l3 3 3-3"
                          />
                        </svg>
                      </span>
                    </button>
                    <div
                      ref={dropdownRef}
                      id="about-mega-menu"
                      className={`mega-menu ${desktopAboutOpen ? 'is-open' : ''}`}
                      role="menu"
                      onMouseEnter={openAbout}
                      onMouseLeave={scheduleCloseAbout}
                    >
                      <div className="mega-menu-inner">
                        {ABOUT_GROUPS.map((group) => (
                          <div key={group.title} className="mega-group" role="none">
                            <h3 className="mega-group-title">{group.title}</h3>
                            <p className="mega-group-desc">{group.description}</p>
                            <ul className="mega-list" role="none">
                              {group.items.map((item) => (
                                <li key={item.label} role="none">
                                  <a
                                    href={item.href}
                                    className="mega-item"
                                    role="menuitem"
                                    onClick={() => setDesktopAboutOpen(false)}
                                  >
                                    <span className="mega-item-label">{item.label}</span>
                                    <span className="mega-item-desc">{item.desc}</span>
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </li>
                )
              }
              return (
                <li key={link.key} className="nav-item">
                  <a
                    className="nav-link"
                    href={link.href}
                    onClick={closeMenu}
                    onMouseEnter={() => setDesktopAboutOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <a href="#contact" className="btn btn--primary cta-btn" onClick={closeMenu}>
            Explore Numa
          </a>
        </div>

        <button
          className={`navbar-toggle ${isOpen ? 'is-open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>
      </div>

      <div
        className={`navbar-mobile ${isOpen ? 'is-open' : ''}`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="navbar-mobile-inner container">
          <ul className="mobile-list">
            {NAV_LINKS.map((link) => {
              if (link.key === 'about') {
                return (
                  <li key={link.key} className="mobile-item">
                    <button
                      className={`mobile-link ${mobileAboutOpen ? 'is-open' : ''}`}
                      aria-expanded={mobileAboutOpen}
                      aria-controls="mobile-about-list"
                      onClick={toggleMobileAbout}
                    >
                      {link.label}
                      <span className="mobile-arrow" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d={mobileAboutOpen ? 'M4 8l3-3 3 3' : 'M4 6l3 3 3-3'}
                          />
                        </svg>
                      </span>
                    </button>
                    <ul
                      id="mobile-about-list"
                      className={`mobile-sub ${mobileAboutOpen ? 'is-open' : ''}`}
                    >
                      {ABOUT_GROUPS.map((group) => (
                        <li key={group.title} className="mobile-sub-group">
                          <h4 className="mobile-sub-title">{group.title}</h4>
                          <ul className="mobile-sub-list">
                            {group.items.map((item) => (
                              <li key={item.label}>
                                <a href={item.href} className="mobile-sub-item" onClick={closeMenu}>
                                  {item.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ul>
                  </li>
                )
              }
              return (
                <li key={link.key} className="mobile-item">
                  <a className="mobile-link" href={link.href} onClick={closeMenu}>
                    {link.label}
                  </a>
                </li>
              )
            })}
            <li className="mobile-item cta-item">
              <a href="#contact" className="btn btn--primary" onClick={closeMenu}>
                Explore Numa
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
