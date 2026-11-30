import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'
import './About.css'

const originalPhoto = (file) =>
  `${import.meta.env.BASE_URL}assets/original/${file}`

const TEAM = [
  {
    name: 'Marawan Zein',
    roles: ['Backend Engineer', 'Embedded Systems Engineer'],
    initials: 'MZ',
    tone: 'forest',
    photo: originalPhoto('marwan-zein.jpg'),
    linkedin: 'https://www.linkedin.com/in/marawan-zein/',
  },
  {
    name: 'Mohamed Akram Ali',
    roles: ['AI/ML Engineer'],
    initials: 'MA',
    tone: 'sand',
    photo: originalPhoto('mohamed-akram-ali.jpg'),
    linkedin: 'https://www.linkedin.com/in/mohamed-akram-ali/',
  },
  {
    name: 'Khaled Nabil',
    roles: ['AI/ML Engineer'],
    initials: 'KN',
    tone: 'mist',
    photo: originalPhoto('khaled-nabil.jpg'),
    linkedin: 'https://www.linkedin.com/in/khaled-nabil619/',
  },
  {
    name: 'Loubid Al Boghdady',
    roles: ['AI/ML Engineer', 'Flutter Developer'],
    initials: 'LA',
    tone: 'forest',
    photo: originalPhoto('loubid-alboghdady.jpg'),
    linkedin: 'https://www.linkedin.com/in/loubid-alboghdady-5657b935a/',
  },
  {
    name: 'Omar',
    roles: ['Backend Engineer', 'DevOps'],
    initials: 'OM',
    tone: 'sand',
    photo: originalPhoto('omar-mohamed.jpg'),
    linkedin: 'https://www.linkedin.com/in/omarioooo/',
  },
  {
    name: 'Yahya Zakaria',
    roles: ['Data Engineer'],
    initials: 'YZ',
    tone: 'mist',
    photo: originalPhoto('yahya-zakaria.jpg'),
    linkedin: 'https://www.linkedin.com/in/yahya-zakaria-82419621a/',
  },
  {
    name: 'Mustafa Ashraf Saad',
    roles: ['Full Stack Engineer'],
    initials: 'MS',
    tone: 'forest',
    photo: originalPhoto('mostafa-ashraf.jpg'),
    linkedin: 'https://www.linkedin.com/in/mustafaashrafsaad/',
  },
  {
    name: 'Muhammed Moghazy',
    roles: ['Software Testing Engineer', 'Marketing'],
    initials: 'MG',
    tone: 'sand',
    photo: originalPhoto('muhammed-moghazy.jpg'),
    linkedin: 'https://www.linkedin.com/in/muhammed-moghazy-68316129b/',
  },
]

const SOCIALS = [
  {
    name: 'TikTok',
    handle: '@numa.fcds',
    href: 'https://www.tiktok.com/@numa.fcds?lang=en-GB',
    className: 'social-tiktok',
    label: 'Watch our stories',
  },
  {
    name: 'Facebook',
    handle: 'Numa Infant Care',
    href: 'https://www.facebook.com/profile.php?id=61596895389103',
    label: 'Join the community',
    className: 'social-facebook',
  },
  {
    name: 'Instagram',
    handle: '@numa.fcds',
    href: 'https://www.instagram.com/numa.fcds/',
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

function LinkedInGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.84v1.98h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.14V23h-4v-6.6c0-1.57-.03-3.6-2.19-3.6-2.2 0-2.53 1.71-2.53 3.48V23h-4V8.5z"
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
        className={[
          'team-photo-img',
          member.photoFit === 'contain' ? 'team-photo-img--contain' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        width={720}
        height={960}
        loading="lazy"
        decoding="async"
      />
    )
  }
  return <span className="team-initials">{member.initials}</span>
}

export default function About() {
  const [heroProgress, setHeroProgress] = useState(0)
  const heroRef = useRef(null)
  const headerRef = useReveal()
  const teamRef = useReveal()
  const socialRef = useReveal()

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const el = heroRef.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const fadeDistance = Math.max(rect.height * 0.85, 1)
        const progress = Math.min(Math.max(-rect.top / fadeDistance, 0), 1)
        setHeroProgress(progress)
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const visualStyle = {
    opacity: 1 - heroProgress * 0.95,
    transform: `translate3d(0, ${heroProgress * -8}%, 0) scale(${1 + heroProgress * 0.12})`,
    filter: `blur(${heroProgress * 10}px) saturate(${1 - heroProgress * 0.35})`,
  }

  const contentStyle = {
    opacity: 1 - heroProgress * 0.55,
    transform: `translate3d(0, ${heroProgress * 28}px, 0)`,
  }

  return (
    <div className="about-page">
      <section className="about-hero" ref={heroRef} aria-label="About Numa team">
        <div className="about-hero-visual" style={visualStyle} aria-hidden="true">
          <div className="about-hero-photo">
            <div className="about-hero-collage">
              {TEAM.map((member, idx) => (
                <div
                  key={member.name}
                  className={`about-hero-tile tone-${member.tone}`}
                  style={{ '--tile-i': idx }}
                >
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt=""
                      className={[
                        'about-hero-tile-img',
                        member.photoFit === 'contain'
                          ? 'about-hero-tile-img--contain'
                          : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      width={720}
                      height={960}
                      loading={idx < 4 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  ) : (
                    <span>{member.initials}</span>
                  )}
                </div>
              ))}
            </div>
            <div className="about-hero-veil" />
          </div>
        </div>

        <div className="container about-hero-content" style={contentStyle}>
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

        <div
          className="about-scroll-hint"
          style={{ opacity: Math.max(0, 1 - heroProgress * 2.2) }}
          aria-hidden="true"
        >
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
                  <span className="team-photo-shade" />
                  <span className="team-linkedin" aria-hidden="true">
                    <LinkedInGlyph />
                  </span>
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
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.name}: ${social.handle}`}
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
