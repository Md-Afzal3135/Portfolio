import { useEffect, useRef } from 'react'
import './Experience.css'

const EXPERIENCE = [
  {
    id: 'exp-lenskart',
    period: '2021 — 2022',
    title: 'Optometrist',
    org: 'Lenskart',
    type: 'work',
    details: [
      'Conducted eye examinations and vision testing',
      'Assisted customers with lens and frame selection',
      'Maintained patient records using MS Excel',
      'Developed strong communication and customer-handling skills',
    ],
  },
]

const EDUCATION = [
  { id: 'edu-btech', period: '2022 — 2026', title: 'B.Tech — Computer Science & Engineering', org: 'Final Year · Graduating 2026' },
  { id: 'edu-optometry', period: '2020', title: 'Diploma in Optometry', org: 'Completed 2020' },
  { id: 'edu-12th', period: '2018', title: '12th Standard', org: 'UP Board' },
  { id: 'edu-10th', period: '2016', title: '10th Standard', org: 'UP Board' },
]

function TimelineItem({ item, index }) {
  return (
    <div className={`ti reveal reveal-delay-${index + 1}`} id={item.id}>
      <div className="ti-dot">
        <div className="ti-dot-inner" />
        <div className="ti-dot-pulse" />
      </div>
      <div className="ti-content">
        <span className="ti-period">{item.period}</span>
        <h4 className="ti-title">{item.title}</h4>
        <p className="ti-org">{item.org}</p>
        {item.details && (
          <ul className="ti-details">
            {item.details.map((d, i) => (
              <li key={i}><span className="ti-detail-dot">→</span>{d}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default function Experience() {
  const ref = useRef(null)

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

  return (
    <section className="section experience-section" id="experience" ref={ref}>
      {/* Aurora */}
      <div className="aurora" style={{
        width: '500px', height: '500px',
        top: '10%', right: '-5%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)'
      }} />

      <div className="container">
        <div className="section-header reveal">
          <span className="section-num">04</span>
          <h2 className="section-title">Experience &amp; Education</h2>
        </div>

        <div className="timeline-grid">
          <div className="timeline-col">
            <div className="tcol-header reveal">
              <span className="tcol-icon">◈</span>
              <h3 className="tcol-title">Work Experience</h3>
            </div>
            <div className="timeline">
              {EXPERIENCE.map((item, i) => (
                <TimelineItem key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>

          <div className="timeline-sep" />

          <div className="timeline-col">
            <div className="tcol-header reveal">
              <span className="tcol-icon">◈</span>
              <h3 className="tcol-title">Education</h3>
            </div>
            <div className="timeline">
              {EDUCATION.map((item, i) => (
                <TimelineItem key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
