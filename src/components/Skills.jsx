import { useEffect, useRef, useState } from 'react'
import './Skills.css'

const SKILL_GROUPS = [
  {
    key: 'frontend',
    icon: '⬡',
    title: 'Frontend',
    color: '#c9a84c',
    skills: [
      { name: 'HTML5', level: 92 },
      { name: 'CSS3', level: 88 },
      { name: 'JavaScript ES6+', level: 82 },
      { name: 'React.js', level: 85 },
      { name: 'Context API', level: 80 },
      { name: 'Axios', level: 78 },
    ],
  },
  {
    key: 'backend',
    icon: '⬡',
    title: 'Backend',
    color: '#b8975e',
    skills: [
      { name: 'Python', level: 88 },
      { name: 'Django', level: 84 },
      { name: 'Django REST Framework', level: 82 },
      { name: 'Simple JWT', level: 78 },
      { name: 'django-cors-headers', level: 75 },
    ],
  },
  {
    key: 'database',
    icon: '⬡',
    title: 'Database',
    color: '#a08060',
    skills: [
      { name: 'MySQL', level: 80 },
      { name: 'PostgreSQL', level: 78 },
      { name: 'SQLite', level: 85 },
    ],
  },
  {
    key: 'tools',
    icon: '⬡',
    title: 'Tools & Others',
    color: '#c9a84c',
    skills: [
      { name: 'Git & GitHub', level: 83 },
      { name: 'VS Code', level: 92 },
      { name: 'Postman', level: 80 },
      { name: 'Pillow', level: 72 },
    ],
  },
]

function SkillBar({ name, level, delay, animate }) {
  return (
    <li className="skill-item">
      <div className="skill-row">
        <span className="skill-name">{name}</span>
        <span className="skill-pct">{level}%</span>
      </div>
      <div className="skill-bar">
        <div
          className="skill-fill"
          style={{
            '--target': `${level}%`,
            width: animate ? `${level}%` : '0%',
            transitionDelay: `${delay * 0.07}s`,
          }}
        />
      </div>
    </li>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          setAnimated(true)
        }
      }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section skills-section" id="skills" ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-num">02</span>
          <h2 className="section-title">Technical Skills</h2>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, gi) => (
            <div
              className={`skill-card reveal reveal-delay-${gi + 1}`}
              key={group.key}
              data-category={group.key}
            >
              <div className="skill-card-header" style={{ '--accent': group.color }}>
                <span className="skill-icon">{group.icon}</span>
                <h3 className="skill-card-title">{group.title}</h3>
                <span className="skill-count">{group.skills.length} skills</span>
              </div>
              <ul className="skill-list">
                {group.skills.map((s, i) => (
                  <SkillBar
                    key={s.name}
                    name={s.name}
                    level={s.level}
                    delay={i}
                    animate={animated}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
