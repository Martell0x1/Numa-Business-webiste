import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

const LOGO_SRC = `${import.meta.env.BASE_URL}assets/numa.jpeg`

const NAV_GROUPS = [
  {
    title: 'Product',
    items: [
      { label: 'How It Works', to: '/#how-it-works' },
      { label: 'Features', to: '/#features' },
      { label: 'Experience', to: '/#experience' },
    ],
  },
  {
    title: 'About',
    items: [
      { label: 'Our Team', to: '/about' },
      { label: 'Introducing Numa', to: '/#introducing' },
      { label: 'The Challenge', to: '/#problem' },
    ],
  },
  {
    title: 'Company',
    items: [
      { label: 'Contact', to: '/#contact' },
      { label: 'Social', to: '/about#social' },
    ],
  },
]

const CONTACT = {
  email: 'numastrap@gmail.com',
  location: 'Numa Infant Care',
}

export default function Footer() {
  const [year] = useState(new Date().getFullYear())

  return (
    <footer className="footer" id="contact" aria-label="Footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="logo-link" aria-label="Numa Home">
            <img src={LOGO_SRC} alt="Numa" className="logo-img" width="120" height="40" />
          </Link>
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
                    <Link to={item.to}>{item.label}</Link>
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
