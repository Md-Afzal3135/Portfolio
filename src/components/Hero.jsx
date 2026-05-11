import { useEffect, useRef } from 'react'
import './Hero.css'

const TICKER_ITEMS = [
  'React.js', 'Django REST Framework', 'Python', 'PostgreSQL',
  'JWT Auth', 'Full Stack Developer', 'Context API', 'Axios',
  'Git & GitHub', 'VS Code', 'Postman',
]

export default function Hero() {
  const titleRef = useRef(null)
  const canvasRef = useRef(null)

  /* ── Character-by-character clip reveal ── */
  useEffect(() => {
    const spans = titleRef.current?.querySelectorAll('.char')
    spans?.forEach((s, i) => {
      s.style.animationDelay = `${0.04 * i + 0.25}s`
    })
  }, [])

  /* ── Particle hero canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let particles = []
    let animId
    const mouse = { x: -9999, y: -9999, radius: 110 }

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      buildParticles()
    }

    const buildParticles = () => {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      const text = 'MA'
      const fontSize = Math.min(w * 0.38, 240)
      ctx.font = `900 ${fontSize}px 'Bebas Neue', sans-serif`
      ctx.fillStyle = '#fff'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(text, w / 2, h / 2)

      const data = ctx.getImageData(0, 0, w, h).data
      ctx.clearRect(0, 0, w, h)

      particles = []
      const gap = Math.max(5, Math.floor(w / 120))

      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          const idx = (y * w + x) * 4
          if (data[idx + 3] > 128) {
            particles.push({
              x: Math.random() * w,
              y: Math.random() * h,
              targetX: x,
              targetY: y,
              vx: 0, vy: 0,
              size: Math.random() * 1.8 + 0.8,
              hue: Math.random() * 25 + 38, // gold range
            })
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (const p of particles) {
        const dx = p.targetX - p.x
        const dy = p.targetY - p.y
        p.vx += dx * 0.055
        p.vy += dy * 0.055

        const mdx = p.x - mouse.x
        const mdy = p.y - mouse.y
        const dist = Math.sqrt(mdx * mdx + mdy * mdy)
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius
          p.vx += (mdx / (dist || 1)) * force * 7
          p.vy += (mdy / (dist || 1)) * force * 7
        }

        p.vx *= 0.86
        p.vy *= 0.86
        p.x += p.vx
        p.y += p.vy

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `hsl(${p.hue}, 72%, 60%)`
        ctx.fill()
      }

      animId = requestAnimationFrame(animate)
    }

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('resize', resize)
    resize()
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const splitChars = (text, className = '') =>
    text.split('').map((ch, i) => (
      <span key={i} className={`char ${className}`}>{ch === ' ' ? '\u00A0' : ch}</span>
    ))

  return (
    <section className="hero" id="hero">
      {/* Particle canvas (background visual) */}
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />

      {/* Vertical grid lines */}
      <div className="hero-grid" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="grid-line" style={{ '--i': i }} />
        ))}
      </div>

      {/* Radial glow */}
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-body container">
        <div className="hero-eyebrow">
          <span className="eyebrow-dash" />
          <span className="eyebrow-label">Python Full Stack Developer</span>
          <span className="eyebrow-avail">
            <span className="avail-pulse" />
            Open to Work
          </span>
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
          <a
            href="#projects"
            className="btn btn-primary"
            id="hero-projects-btn"
            onClick={e => { e.preventDefault(); document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' }) }}
          >
            <span>View Projects</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
            </svg>
          </a>
          <a
            href="#contact"
            className="btn btn-ghost"
            id="hero-contact-btn"
            onClick={e => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }) }}
          >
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

      {/* Rotating badge */}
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
