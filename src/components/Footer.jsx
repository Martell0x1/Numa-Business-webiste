import { useState } from 'react'
import './Footer.css'

const LOGO_SRC = `${import.meta.env.BASE_URL}assets/numa.jpeg`

const NAV_GROUPS = [
  {
    title: 'Product',
    items: [
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Features', href: '#features' },
      { label: 'Experience', href: '#experience' },
    ],
  },
  {
    title: 'About',
    items: [
      { label: 'Our Story', href: '#about' },
      { label: 'Introducing Numa', href: '#introducing' },
      { label: 'The Challenge', href: '#problem' },
    ],
  },
  {
    title: 'Company',
    items: [
      { label: 'Contact', href: '#contact' },
    ],
  },
]

const CONTACT = {
  email: 'hello@numa.example',
  location: 'Numa Infant Care',
}

export default function Footer() {
  const [year] = useState(new Date().getFullYear())

  return (
    <footer className="footer" id="contact" aria-label="Footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#hero" className="logo-link" aria-label="Numa Home">
            <img src={LOGO_SRC} alt="Numa" className="logo-img" width="120" height="40" />
          </a>
          <p className="footer-desc">
            Intelligent infant monitoring built around care, responsibility,
            and peace of mind.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="footer-nav-group">
              <h4>{group.title}</h4>
              <ul>
                {group.items.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="footer-contact">
          <h4>Contact</h4>
          <a href={`mailto:${CONTACT.email}`} className="footer-email">
            {CONTACT.email}
          </a>
          <p>{CONTACT.location}</p>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="copyright">
          &copy; {year} Numa Infant Care. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
