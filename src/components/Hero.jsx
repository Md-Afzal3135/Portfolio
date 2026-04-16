import { useEffect, useRef } from 'react'
import './Hero.css'

const TICKER_ITEMS = [
  'React.js', 'Django REST Framework', 'Python', 'PostgreSQL',
  'JWT Auth', 'Full Stack Developer', 'Context API', 'Axios',
  'Git & GitHub', 'VS Code', 'Postman',
]

export default function Hero() {
  const titleRef = useRef(null)

  useEffect(() => {
    const spans = titleRef.current?.querySelectorAll('.char')
    spans?.forEach((s, i) => {
      s.style.animationDelay = `${0.05 * i + 0.3}s`
    })
  }, [])

  const splitChars = (text, className = '') =>
    text.split('').map((ch, i) => (
      <span key={i} className={`char ${className}`}>{ch === ' ' ? '\u00A0' : ch}</span>
    ))

  return (
    <section className="hero" id="hero">
      {/* Grid lines */}
      <div className="hero-grid">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="grid-line" style={{ '--i': i }} />
        ))}
      </div>

      {/* Radial glow */}
      <div className="hero-glow" />

      <div className="hero-body container">
        <div className="hero-eyebrow">
          <span className="eyebrow-dash" />
          <span className="eyebrow-label">Python Full Stack Developer</span>
        </div>

        <h1 className="hero-title" ref={titleRef}>
          <span className="title-row">
            {splitChars('MOHD')}
          </span>
          <span className="title-row title-row-2">
            <em className="title-italic">{splitChars('AFZAL', 'italic-char')}</em>
          </span>
        </h1>

        <p className="hero-desc">
          Building scalable, user-friendly web applications<br />
          with <strong>React</strong> &amp; <strong>Django REST Framework</strong>
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary" id="hero-projects-btn" onClick={e => { e.preventDefault(); document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' }) }}>
            <span>View Projects</span>
          </a>
          <a href="#contact" className="btn btn-ghost" id="hero-contact-btn" onClick={e => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }) }}>
            <span>Get in Touch</span>
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-val">1+</span>
            <span className="stat-label">Full Stack Project</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-val">10+</span>
            <span className="stat-label">Technologies</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-val">2026</span>
            <span className="stat-label">Graduating</span>
          </div>
        </div>
      </div>

      {/* Open To Work badge */}
      <div className="hero-badge">
        <div className="badge-circle">
          <svg viewBox="0 0 100 100" className="badge-svg">
            <defs>
              <path id="circle-path" d="M 50,50 m -32,0 a 32,32 0 1,1 64,0 a 32,32 0 1,1 -64,0" />
            </defs>
            <text className="badge-text">
              <textPath href="#circle-path" startOffset="0%">
                OPEN TO WORK · OPEN TO WORK · OPEN TO WORK ·&nbsp;
              </textPath>
            </text>
          </svg>
          <span className="badge-inner-text">OTW</span>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="scroll-hint">
        <div className="scroll-line-wrap">
          <div className="scroll-line-inner" />
        </div>
        <span>Scroll</span>
      </div>

      {/* Ticker */}
      <div className="hero-ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="ticker-item">
              {item} <span className="ticker-dot">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
