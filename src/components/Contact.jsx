import { useEffect, useRef } from 'react'
import './Contact.css'

const LINKS = [
  {
    id: 'contact-email',
    label: 'Email',
    value: 'amohd3135@gmail.com',
    href: 'mailto:amohd3135@gmail.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="4" width="20" height="16" rx="2" /><polyline points="2,4 12,13 22,4" />
      </svg>
    ),
  },
  {
    id: 'contact-phone',
    label: 'Phone',
    value: '+91 7525881560',
    href: 'tel:+917525881560',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.98 9.71a19.79 19.79 0 01-3.07-8.67A2 2 0 012.88 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
  },
  {
    id: 'contact-github',
    label: 'GitHub',
    value: 'Md-Afzal3135',
    href: 'https://github.com/Md-Afzal3135',
    target: '_blank',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
      </svg>
    ),
  },
  {
    id: 'contact-linkedin',
    label: 'LinkedIn',
    value: 'mohd-afzal-121a58312',
    href: 'https://linkedin.com/in/mohd-afzal-121a58312',
    target: '_blank',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
        <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
]

export default function Contact() {
  const ref = useRef(null)
  const magnetRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.08 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  /* Magnetic button */
  useEffect(() => {
    const btn = magnetRef.current
    if (!btn) return
    const strength = 0.38
    let vx = 0, vy = 0

    const onMove = (e) => {
      const rect = btn.getBoundingClientRect()
      vx = (e.clientX - (rect.left + rect.width / 2)) * strength
      vy = (e.clientY - (rect.top + rect.height / 2)) * strength
      btn.style.transform = `translate(${vx}px, ${vy}px)`
    }
    const onLeave = () => {
      const spring = () => {
        vx *= 0.78; vy *= 0.78
        btn.style.transform = `translate(${vx}px, ${vy}px)`
        if (Math.abs(vx) > 0.1 || Math.abs(vy) > 0.1) requestAnimationFrame(spring)
        else btn.style.transform = ''
      }
      spring()
    }
    btn.addEventListener('mousemove', onMove)
    btn.addEventListener('mouseleave', onLeave)
    return () => {
      btn.removeEventListener('mousemove', onMove)
      btn.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <section className="section contact-section" id="contact" ref={ref}>
      {/* Aurora */}
      <div className="contact-glow" />
      <div className="aurora" style={{
        width: '800px', height: '600px',
        top: '-20%', left: '50%',
        transform: 'translateX(-50%)',
        background: 'radial-gradient(circle, rgba(201,168,76,0.065) 0%, transparent 70%)'
      }} />

      <div className="container">
        <div className="section-header reveal">
          <span className="section-num">05</span>
          <h2 className="section-title">Let's Connect</h2>
        </div>

        <div className="contact-grid">
          <div className="contact-left reveal reveal-delay-1">
            <h3 className="contact-headline">
              Open to opportunities.<br />
              <em>Let's build something great.</em>
            </h3>
            <p className="contact-body">
              I'm actively looking for entry-level full stack developer roles. Whether you have a project idea or want to discuss collaboration — I'd love to hear from you.
            </p>
            <div className="contact-availability">
              <span className="avail-dot" />
              <span className="avail-text">Available for work — immediately</span>
            </div>

            <div className="contact-cta-wrap">
              <a
                ref={magnetRef}
                href="mailto:amohd3135@gmail.com"
                className="btn btn-primary contact-magnetic"
                id="contact-hire-btn"
              >
                <span>Hire Me</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
            </div>
          </div>

          <div className="contact-links reveal reveal-delay-2">
            {LINKS.map((link, i) => (
              <a
                key={link.id}
                id={link.id}
                href={link.href}
                target={link.target}
                rel={link.target ? 'noopener noreferrer' : undefined}
                className="contact-card glass"
                style={{ '--delay': `${i * 0.07}s` }}
              >
                <div className="cc-icon">{link.icon}</div>
                <div className="cc-text">
                  <span className="cc-label">{link.label}</span>
                  <span className="cc-value">{link.value}</span>
                </div>
                <svg className="cc-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
