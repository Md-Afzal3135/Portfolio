import './Footer.css'

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="footer-line" />
      <div className="footer-inner container">
        <div className="footer-left">
          <span className="footer-logo">MA<span className="footer-logo-dot" /></span>
          <p className="footer-tagline">Python Full Stack Developer · Open to Work</p>
        </div>

        <div className="footer-center">
          <p className="footer-copy">© 2026 Md Afzal. All rights reserved.</p>
          <p className="footer-decl">Designed &amp; developed with care.</p>
        </div>

        <div className="footer-right">
          <button className="back-to-top" onClick={scrollTop} id="back-to-top" aria-label="Back to top">
            <span className="btt-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" />
              </svg>
            </span>
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
