import { useEffect, useRef } from 'react'
import './Projects.css'

const FEATURES = [
  'JWT Auth (Access + Refresh Tokens)',
  'Product Catalog with Search, Sort & Filter',
  'Persistent Shopping Cart',
  'Order Tracking: Pending → Delivered',
  'Global State via React Context API',
  'Django Admin Panel',
  'Responsive UI inspired by Lenskart',
]

const STACK = ['React.js', 'Django', 'DRF', 'PostgreSQL', 'Python', 'Simple JWT', 'Axios', 'Context API', 'Pillow', 'django-cors-headers']

export default function Projects() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section projects-section" id="projects" ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-num">03</span>
          <h2 className="section-title">Projects</h2>
        </div>

        <div className="project-featured reveal reveal-delay-1">
          {/* Top Bar */}
          <div className="pf-topbar">
            <div className="pf-badge-row">
              <span className="pf-badge">Featured Project</span>
              <span className="pf-badge pf-badge-alt">Full Stack · E-Commerce</span>
            </div>
            <a
              href="https://github.com/Md-Afzal3135/optihub.project"
              target="_blank"
              rel="noopener noreferrer"
              className="pf-github-link"
              id="optihub-github-link"
              aria-label="View on GitHub"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" /></svg>
              <span>View on GitHub</span>
            </a>
          </div>

          <div className="pf-body">
            {/* Left: info */}
            <div className="pf-left">
              <h3 className="pf-title">OptiHub</h3>
              <p className="pf-subtitle">Premium Eyewear E-Commerce Store</p>
              <p className="pf-desc">
                A full-stack e-commerce web application with a responsive UI inspired by Lenskart. Built end-to-end with React on the frontend and Django REST Framework on the backend, featuring a complete shopping pipeline.
              </p>

              <div className="pf-features">
                <h4 className="pf-features-label">Key Features</h4>
                <ul className="pf-feature-list">
                  {FEATURES.map((f, i) => (
                    <li key={i} className="pf-feature-item">
                      <span className="pf-feature-dot">✦</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <a href="https://github.com/Md-Afzal3135/optihub.project" target="_blank" rel="noopener noreferrer" className="pf-cta btn btn-primary" id="optihub-cta-btn">
                <span>View Repository</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></svg>
              </a>
            </div>

            {/* Right: mock screen + stack */}
            <div className="pf-right">
              <div className="pf-mockup">
                <div className="pf-window-bar">
                  <span className="wd wd-r" />
                  <span className="wd wd-y" />
                  <span className="wd wd-g" />
                  <span className="pf-url">optihub.project</span>
                </div>
                <div className="pf-screen">
                  <div className="pf-screen-nav">
                    <div className="pf-s-logo" />
                    <div className="pf-s-links">
                      <div className="pf-s-link" />
                      <div className="pf-s-link" />
                      <div className="pf-s-link" />
                    </div>
                    <div className="pf-s-btn" />
                  </div>
                  <div className="pf-screen-hero">
                    <div className="pf-sh-text" />
                    <div className="pf-sh-text short" />
                    <div className="pf-sh-cta" />
                  </div>
                  <div className="pf-screen-products">
                    {[1, 2, 3].map((n) => (
                      <div key={n} className="pf-product-card">
                        <div className="pf-product-img" />
                        <div className="pf-product-info">
                          <div className="pf-pi-line" />
                          <div className="pf-pi-line short" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pf-stack">
                <span className="pf-stack-label">Tech Stack</span>
                <div className="pf-stack-tags">
                  {STACK.map(t => (
                    <span key={t} className="pf-stack-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* More coming soon */}
        <div className="projects-coming reveal reveal-delay-2">
          <span className="pcm-line" />
          <p className="pcm-text">More projects in progress — check GitHub for updates</p>
          <span className="pcm-line" />
        </div>
      </div>
    </section>
  )
}
