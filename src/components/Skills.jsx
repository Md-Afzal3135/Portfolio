import { useEffect, useRef } from 'react'
import './Skills.css'

const SKILLS = [
  // Frontend
  { name: 'React.js', category: 'frontend', level: 3 },
  { name: 'HTML5', category: 'frontend', level: 3 },
  { name: 'CSS3', category: 'frontend', level: 3 },
  { name: 'JavaScript ES6+', category: 'frontend', level: 2 },
  { name: 'Context API', category: 'frontend', level: 2 },
  { name: 'Axios', category: 'frontend', level: 2 },
  // Backend
  { name: 'Python', category: 'backend', level: 3 },
  { name: 'Django', category: 'backend', level: 3 },
  { name: 'Django REST Framework', category: 'backend', level: 2 },
  { name: 'Simple JWT', category: 'backend', level: 2 },
  { name: 'OpenCV', category: 'backend', level: 1 },
  // Database
  { name: 'PostgreSQL', category: 'database', level: 3 },
  { name: 'Neon Postgres', category: 'database', level: 2 },
  { name: 'Railway', category: 'database', level: 2 },
  { name: 'SQLite', category: 'database', level: 3 },
  // Tools
  { name: 'Git & GitHub', category: 'tools', level: 3 },
  { name: 'Vercel', category: 'tools', level: 2 },
  { name: 'Render', category: 'tools', level: 2 },
  { name: 'EmailJS', category: 'tools', level: 2 },
  { name: 'VS Code', category: 'tools', level: 3 },
  { name: 'Postman', category: 'tools', level: 2 },
  { name: 'Pillow', category: 'tools', level: 1 },
]

const CATEGORIES = [
  { key: 'all',      label: 'All' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend',  label: 'Backend' },
  { key: 'database', label: 'Database' },
  { key: 'tools',    label: 'Tools' },
]

// Level → aura class
const LEVEL_MAP = { 1: 'aura-low', 2: 'aura-mid', 3: 'aura-high' }

export default function Skills() {
  const ref = useRef(null)
  const filterRef = useRef('all')
  const cloudRef = useRef(null)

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

  const handleFilter = (key) => {
    filterRef.current = key
    if (!cloudRef.current) return
    const tags = cloudRef.current.querySelectorAll('.skill-tag')
    tags.forEach(tag => {
      const cat = tag.dataset.category
      if (key === 'all' || cat === key) {
        tag.style.opacity = '1'
        tag.style.transform = 'scale(1)'
        tag.style.pointerEvents = 'auto'
      } else {
        tag.style.opacity = '0.15'
        tag.style.transform = 'scale(0.92)'
        tag.style.pointerEvents = 'none'
      }
    })
    // Highlight active filter btn
    const btns = ref.current?.querySelectorAll('.filter-btn')
    btns?.forEach(b => b.classList.toggle('active', b.dataset.key === key))
  }

  return (
    <section className="section skills-section" id="skills" ref={ref}>
      {/* Aurora */}
      <div className="aurora" style={{
        width: '600px', height: '400px',
        top: '20%', right: '-10%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)'
      }} />

      <div className="container">
        <div className="section-header reveal">
          <span className="section-num">02</span>
          <h2 className="section-title">Technical Skills</h2>
        </div>

        {/* Filter tabs */}
        <div className="skills-filters reveal reveal-delay-1">
          {CATEGORIES.map(c => (
            <button
              key={c.key}
              className={`filter-btn ${c.key === 'all' ? 'active' : ''}`}
              data-key={c.key}
              onClick={() => handleFilter(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Tag cloud */}
        <div className="skill-cloud reveal reveal-delay-2" ref={cloudRef}>
          {SKILLS.map((s, i) => (
            <span
              key={s.name}
              className={`skill-tag ${LEVEL_MAP[s.level]}`}
              data-category={s.category}
              style={{ '--delay': `${i * 0.03}s` }}
            >
              {s.name}
              <span className="skill-tag-dots">
                {Array.from({ length: 3 }).map((_, j) => (
                  <span key={j} className={`level-dot ${j < s.level ? 'filled' : ''}`} />
                ))}
              </span>
            </span>
          ))}
        </div>

        {/* Legend */}
        <div className="skills-legend reveal reveal-delay-3">
          <span className="legend-item">
            <span className="legend-swatch aura-high" />
            Expert
          </span>
          <span className="legend-item">
            <span className="legend-swatch aura-mid" />
            Proficient
          </span>
          <span className="legend-item">
            <span className="legend-swatch aura-low" />
            Familiar
          </span>
        </div>
      </div>
    </section>
  )
}
