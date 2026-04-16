import { useState, useEffect } from 'react'
import './Navbar.css'

const links = [
  { href: '#about', label: 'About', num: '01' },
  { href: '#skills', label: 'Skills', num: '02' },
  { href: '#projects', label: 'Projects', num: '03' },
  { href: '#experience', label: 'Experience', num: '04' },
  { href: '#contact', label: 'Contact', num: '05' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { threshold: 0.3 }
    )
    links.forEach(l => {
      const el = document.querySelector(l.href)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const handleClick = (href) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${open ? 'menu-open' : ''}`}>
      <div className="navbar-inner">
        <a href="#hero" className="nav-logo" onClick={() => handleClick('#hero')}>
          <span className="nav-logo-text">MA</span>
          <span className="nav-logo-dot" />
        </a>

        <ul className="nav-links">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`nav-link ${active === l.href.slice(1) ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleClick(l.href) }}
              >
                <span className="nav-num">{l.num}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="mailto:amohd3135@gmail.com" className="nav-cta btn btn-primary">
          <span>Hire Me</span>
        </a>

        <button
          className={`hamburger ${open ? 'open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          id="hamburger"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        <ul>
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className="mobile-link"
                onClick={(e) => { e.preventDefault(); handleClick(l.href) }}
              >
                <span className="mobile-num">{l.num}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="mailto:amohd3135@gmail.com" className="mobile-cta btn btn-primary">
          <span>Hire Me</span>
        </a>
      </div>
    </nav>
  )
}
