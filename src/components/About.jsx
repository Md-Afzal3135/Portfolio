import { useEffect, useRef } from 'react'
import './About.css'

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.15 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section about-section" id="about" ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-num">01</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-grid">
          <div className="about-visual reveal">
            <div className="av-frame">
              <div className="av-inner">
                <div className="av-initials">MA</div>
                <div className="av-glow" />
              </div>
              <div className="av-corner av-tl" />
              <div className="av-corner av-tr" />
              <div className="av-corner av-bl" />
              <div className="av-corner av-br" />
              <div className="av-label">B.Tech CSE · 2022–2026</div>
            </div>
          </div>

          <div className="about-text">
            <p className="about-lead reveal reveal-delay-1">
              Motivated and detail-oriented Full Stack Developer with a strong foundation in both frontend and backend technologies.
            </p>
            <p className="about-body reveal reveal-delay-2">
              Seeking an entry-level role where I can apply my skills in React and Django REST Framework to build scalable, user-friendly web applications. My background in Optometry — working at Lenskart — gives me a unique perspective on UX and customer needs, which I channel into the interfaces I build.
            </p>

            <div className="about-meta reveal reveal-delay-3">
              {[
                { label: 'Location', value: 'India' },
                { label: 'Role', value: 'Fresher / Entry-Level' },
                { label: 'Available', value: 'Immediately' },
                { label: 'Focus', value: 'Full Stack Web Dev' },
              ].map(m => (
                <div className="meta-item" key={m.label}>
                  <span className="meta-label">{m.label}</span>
                  <span className="meta-value">{m.value}</span>
                </div>
              ))}
            </div>

            <div className="about-links reveal reveal-delay-4">
              <a href="https://github.com/Md-Afzal3135" target="_blank" rel="noopener noreferrer" className="about-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" /></svg>
                GitHub
              </a>
              <a href="https://linkedin.com/in/mohd-afzal-121a58312" target="_blank" rel="noopener noreferrer" className="about-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
