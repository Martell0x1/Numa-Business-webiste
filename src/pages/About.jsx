import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'
import './About.css'

const asset = (file) => `${import.meta.env.BASE_URL}assets/${encodeURI(file)}`

const TEAM = [
  {
    name: 'Marawan Zein',
    roles: ['Backend Developer', 'IoT', 'DevOps'],
    initials: 'MZ',
    tone: 'forest',
    photo: asset('marwan-zein.jpg'),
    linkedin: 'https://www.linkedin.com/in/marawan-zein/',
  },
  {
    name: 'Mohamed Akram Ali',
    roles: ['AI Engineer'],
    initials: 'MA',
    tone: 'sand',
    photo: asset('Mohamed Akram Ali.jpg'),
    linkedin: 'https://www.linkedin.com/in/mohamed-akram-ali/',
  },
  {
    name: 'Khaled Nabil',
    roles: ['AI Engineer'],
    initials: 'KN',
    tone: 'mist',
    photo: asset('Khaled Nabil Fathy Mohamed .jpeg'),
    linkedin: 'https://www.linkedin.com/in/khaled-nabil619/',
  },
  {
    name: 'Loubid Al Boghdady',
    roles: ['AI Engineer', 'Flutter Developer'],
    initials: 'LA',
    tone: 'forest',
    photo: asset('Loubid Alboghdady.jpg'),
    linkedin: 'https://www.linkedin.com/in/loubid-alboghdady-5657b935a/',
  },
  {
    name: 'Omar',
    roles: ['Backend Developer', 'DevOps'],
    initials: 'OM',
    tone: 'sand',
    photo: asset('Omar Mohamed.jpg'),
    linkedin: 'https://www.linkedin.com/in/omarioooo/',
  },
  {
    name: 'Yahya Zakaria',
    roles: ['Data Engineer'],
    initials: 'YZ',
    tone: 'mist',
    photo: asset('Yahya Mahmoud Zakaria.jpg'),
    linkedin: 'https://www.linkedin.com/in/yahya-zakaria-82419621a/',
  },
  {
    name: 'Mustafa Ashraf Saad',
    roles: ['Front End Developer'],
    initials: 'MS',
    tone: 'forest',
    photo: asset('mostafa_ashraf.jpeg'),
    linkedin: 'https://www.linkedin.com/in/mustafaashrafsaad/',
  },
  {
    name: 'Muhammed Moghazy',
    roles: ['Media', 'Testing'],
    initials: 'MG',
    tone: 'sand',
    photo: asset('Muhammed Moghazy.png'),
    linkedin: 'https://www.linkedin.com/in/muhammed-moghazy-68316129b/',
  },
]

const SOCIALS = [
  {
    name: 'TikTok',
    handle: '@numa.care',
    href: '#',
    className: 'social-tiktok',
    label: 'Watch our stories',
  },
  {
    name: 'Facebook',
    handle: 'Numa Infant Care',
    href: '#',
    label: 'Join the community',
    className: 'social-facebook',
  },
  {
    name: 'Instagram',
    handle: '@numa.care',
    href: '#',
    label: 'See the journey',
    className: 'social-instagram',
  },
]

function SocialIcon({ name }) {
  if (name === 'TikTok') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.3a6.34 6.34 0 0010.86 4.48V8.9a8.2 8.2 0 005.58 2.16V7.61a4.85 4.85 0 01-1.99-.92z"
        />
      </svg>
    )
  }
  if (name === 'Facebook') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.17 2.09 15.92 2 14.79 2 11.93 2 10 3.82 10 7.29V9.5H7.5v4H10V22h4v-8.5z"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2A3.2 3.2 0 1115.2 12 3.2 3.2 0 0112 15.2zm6.4-8.5a1.2 1.2 0 11-1.2-1.2 1.2 1.2 0 011.2 1.2zM12 2.2c-2.7 0-3.04.01-4.1.06A6.1 6.1 0 004.1 4.1a6.1 6.1 0 00-1.84 3.8C2.21 8.96 2.2 9.3 2.2 12s.01 3.04.06 4.1A6.1 6.1 0 004.1 19.9a6.1 6.1 0 003.8 1.84c1.06.05 1.4.06 4.1.06s3.04-.01 4.1-.06a6.1 6.1 0 003.8-1.84 6.1 6.1 0 001.84-3.8c.05-1.06.06-1.4.06-4.1s-.01-3.04-.06-4.1A6.1 6.1 0 0019.9 4.1a6.1 6.1 0 00-3.8-1.84C15.04 2.21 14.7 2.2 12 2.2zm0 1.8c2.65 0 2.96.01 4 .06a4.3 4.3 0 012.7 1.24 4.3 4.3 0 011.24 2.7c.05 1.04.06 1.35.06 4s-.01 2.96-.06 4a4.3 4.3 0 01-1.24 2.7 4.3 4.3 0 01-2.7 1.24c-1.04.05-1.35.06-4 .06s-2.96-.01-4-.06a4.3 4.3 0 01-2.7-1.24 4.3 4.3 0 01-1.24-2.7c-.05-1.04-.06-1.35-.06-4s.01-2.96.06-4a4.3 4.3 0 011.24-2.7 4.3 4.3 0 012.7-1.24c1.04-.05 1.35-.06 4-.06z"
      />
    </svg>
  )
}

function MemberPhoto({ member }) {
  if (member.photo) {
    return (
      <img
        src={member.photo}
        alt=""
        className="team-photo-img"
        loading="lazy"
        decoding="async"
      />
    )
  }
  return <span className="team-initials">{member.initials}</span>
}

export default function About() {
  const [heroOpacity, setHeroOpacity] = useState(1)
  const [heroScale, setHeroScale] = useState(1)
  const heroRef = useRef(null)
  const headerRef = useReveal()
  const teamRef = useReveal()
  const socialRef = useReveal()

  useEffect(() => {
    const onScroll = () => {
      const el = heroRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const fadeDistance = Math.max(rect.height * 0.75, 1)
      const progress = Math.min(Math.max(-rect.top / fadeDistance, 0), 1)
      setHeroOpacity(1 - progress * 0.92)
      setHeroScale(1 + progress * 0.08)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="about-page">
      <section className="about-hero" ref={heroRef} aria-label="About Numa team">
        <div
          className="about-hero-visual"
          style={{ opacity: heroOpacity, transform: `scale(${heroScale})` }}
          aria-hidden="true"
        >
          <div className="about-hero-photo">
            <div className="about-hero-collage">
              {TEAM.slice(0, 8).map((member) => (
                <div
                  key={member.name}
                  className={`about-hero-tile tone-${member.tone}`}
                >
                  {member.photo ? (
                    <img src={member.photo} alt="" className="about-hero-tile-img" />
                  ) : (
                    <span>{member.initials}</span>
                  )}
                </div>
              ))}
            </div>
            <div className="about-hero-veil" />
          </div>
        </div>

        <div className="container about-hero-content">
          <span className="kicker">The team</span>
          <h1>
            Built by people
            <br />
            who care deeply.
          </h1>
          <p>
            Eight builders across AI, IoT, backend, frontend, data, and media —
            shaping Numa into calm, intelligent infant care.
          </p>
          <a href="#team" className="btn btn--primary">
            Meet the developers
          </a>
        </div>

        <div className="about-scroll-hint" aria-hidden="true">
          <span>Scroll</span>
          <span className="about-scroll-line" />
        </div>
      </section>

      <section className="about-team section" id="team" aria-label="Numa developers">
        <div className="container">
          <div className="section-header reveal" ref={headerRef}>
            <span className="kicker">Developers</span>
            <h2>The people behind Numa</h2>
            <p>
              A multidisciplinary crew covering the full stack of intelligent
              infant monitoring — from sensors and models to the experience in
              parents&apos; hands.
            </p>
          </div>

          <div className="team-grid reveal" ref={teamRef}>
            {TEAM.map((member, idx) => (
              <a
                key={member.name}
                href={member.linkedin}
                className={`team-card reveal-delay-${(idx % 6) + 1} tone-${member.tone}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on LinkedIn`}
              >
                <div className="team-photo" aria-hidden="true">
                  <MemberPhoto member={member} />
                  <span className="team-photo-ring" />
                </div>
                <div className="team-body">
                  <h3>{member.name}</h3>
                  <ul className="team-roles">
                    {member.roles.map((role) => (
                      <li key={role}>{role}</li>
                    ))}
                  </ul>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="about-social section" id="social" aria-label="Numa on social media">
        <div className="container">
          <div className="section-header reveal" ref={socialRef}>
            <span className="kicker">Stay close</span>
            <h2>Follow Numa</h2>
            <p>
              Stories, updates, and glimpses into how we&apos;re building care
              that feels human.
            </p>
          </div>

          <div className="social-grid">
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className={`social-card ${social.className}`}
                aria-label={`${social.name} (placeholder)`}
              >
                <div className="social-card-icon">
                  <SocialIcon name={social.name} />
                </div>
                <div className="social-card-body">
                  <span className="social-card-name">{social.name}</span>
                  <span className="social-card-handle">{social.handle}</span>
                  <span className="social-card-label">{social.label}</span>
                </div>
                <span className="social-card-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </div>

          <div className="about-back">
            <Link to="/" className="btn btn--outline">
              Back to home
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
