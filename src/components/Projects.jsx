import { useEffect, useRef } from 'react'
import './Projects.css'

const PROJECTS_DATA = [
  {
    title: 'IntelliAttend',
    subtitle: 'AI-Powered Geofenced Attendance System',
    desc: 'A robust production-ready platform featuring face registration with liveness detection, 3D-head-movement tracking, and geofenced QR-based attendance. Includes role-based dashboards for students, teachers, and admins.',
    features: [
      'Face Registration & Liveness Detection',
      'Geofencing via Haversine Formula',
      'Rotating QR Code Verification (pyotp)',
      'Role-Based Access Control (RBAC)',
      'Neon PostgreSQL with Connection Pooling',
      'Deployed on Vercel & Render',
    ],
    stack: ['React.js', 'Django', 'DRF', 'Neon Postgres', 'OpenCV', 'EmailJS', 'Vercel'],
    githubUrl: 'https://github.com/Md-Afzal3135/IntelliAttend',
    domain: 'intelliattend.app',
    badges: ['AI/CV', 'Full Stack', 'Security'],
  },
  {
    title: 'ExamFlow',
    subtitle: 'Comprehensive Examination Management Platform',
    desc: 'A full-stack examination portal with robust analytics for admins and a seamless test-taking experience for students. Features secure authentication, automated grading, and email notifications.',
    features: [
      'Student Management & Analytics',
      'Interactive Performance Charts',
      'Email Notifications (EmailJS)',
      'Railway PostgreSQL Integration',
      'Production Deployment with Gunicorn/Whitenoise',
      'Secure User Authentication',
    ],
    stack: ['React.js', 'Django', 'PostgreSQL', 'EmailJS', 'Chart.js', 'Render', 'Railway'],
    githubUrl: 'https://github.com/Md-Afzal3135/ExamFlow',
    domain: 'examflow.net',
    badges: ['Analytics', 'Full Stack', 'Education'],
  },
  {
    title: 'OptiHub',
    subtitle: 'Premium Eyewear E-Commerce Store',
    desc: 'A full-stack e-commerce web application with a responsive UI inspired by Lenskart. Built end-to-end with React on the frontend and Django REST Framework on the backend, featuring a complete shopping pipeline.',
    features: [
      'JWT Auth (Access + Refresh Tokens)',
      'Product Catalog with Search, Sort & Filter',
      'Persistent Shopping Cart',
      'Order Tracking: Pending → Delivered',
      'Global State via React Context API',
      'Django Admin Panel',
      'Responsive UI inspired by Lenskart',
    ],
    stack: ['React.js', 'Django', 'DRF', 'PostgreSQL', 'Python', 'Simple JWT', 'Axios', 'Context API', 'Pillow'],
    githubUrl: 'https://github.com/Md-Afzal3135/optihub.project',
    domain: 'optihub.project',
    badges: ['Featured', 'Full Stack', 'E-Commerce'],
  }
]

function addTilt(el) {
  if (!el) return
  const onMove = (e) => {
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(8px)`
    el.style.setProperty('--glow-x', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--glow-y', `${(y + 0.5) * 100}%`)
  }
  const onLeave = () => {
    el.style.transform = ''
  }
  el.addEventListener('mousemove', onMove)
  el.addEventListener('mouseleave', onLeave)
  return () => {
    el.removeEventListener('mousemove', onMove)
    el.removeEventListener('mouseleave', onLeave)
  }
}

function ProjectBento({ project, index }) {
  const cardRef = useRef(null)
  const mockupRef = useRef(null)

  useEffect(() => {
    const c1 = addTilt(cardRef.current)
    const c2 = addTilt(mockupRef.current)
    return () => { c1?.(); c2?.() }
  }, [])

  return (
    <div className="bento-grid" style={{ marginBottom: index !== PROJECTS_DATA.length - 1 ? '5rem' : '0' }}>
      {/* Main card */}
      <div className="bento-card bento-main reveal glass" ref={cardRef} style={{ '--glow-x': '50%', '--glow-y': '50%' }}>
        <div className="bento-glow" />
        <div className="bento-badges">
          {project.badges.map(b => (
            <span key={b} className={`bento-badge ${!['Featured', 'AI/CV', 'Analytics'].includes(b) ? 'bento-badge-alt' : ''}`}>
              {b}
            </span>
          ))}
        </div>
        <h3 className="bento-title">{project.title}</h3>
        <p className="bento-subtitle">{project.subtitle}</p>
        <p className="bento-desc">{project.desc}</p>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary bento-cta"
        >
          <span>View Repository</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
          </svg>
        </a>
      </div>

      {/* Mockup card */}
      <div className="bento-card bento-mockup reveal reveal-delay-1 glass" ref={mockupRef} style={{ '--glow-x': '50%', '--glow-y': '50%' }}>
        <div className="bento-glow" />
        <div className="pf-mockup">
          <div className="pf-window-bar">
            <span className="wd wd-r" /><span className="wd wd-y" /><span className="wd wd-g" />
            <span className="pf-url">{project.domain}</span>
          </div>
          <div className="pf-screen">
            <div className="pf-screen-nav">
              <div className="pf-s-logo" />
              <div className="pf-s-links">
                <div className="pf-s-link" /><div className="pf-s-link" /><div className="pf-s-link" />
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
      </div>

      {/* Features card */}
      <div className="bento-card bento-features reveal reveal-delay-2 glass">
        <div className="bento-glow" />
        <h4 className="bento-section-label">Key Features</h4>
        <ul className="feature-list">
          {project.features.map((f, i) => (
            <li key={i} className="feature-item">
              <span className="feature-dot">✦</span>
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* Stack card */}
      <div className="bento-card bento-stack reveal reveal-delay-3 glass">
        <div className="bento-glow" />
        <h4 className="bento-section-label">Tech Stack</h4>
        <div className="stack-tags">
          {project.stack.map(t => (
            <span key={t} className="stack-tag">{t}</span>
          ))}
        </div>
      </div>

      {/* GitHub link card */}
      <div className="bento-card bento-github reveal reveal-delay-4 glass">
        <div className="bento-glow" />
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="github-card-link">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
          </svg>
          <span className="github-label">View on GitHub</span>
          <svg className="github-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
          </svg>
        </a>
      </div>
    </div>
  )
}

export default function Projects() {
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
    <section className="section projects-section" id="projects" ref={ref}>
      {/* Aurora */}
      <div className="aurora" style={{
        width: '700px', height: '500px',
        bottom: '0', left: '-12%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.045) 0%, transparent 70%)'
      }} />

      <div className="container">
        <div className="section-header reveal">
          <span className="section-num">03</span>
          <h2 className="section-title">Projects</h2>
        </div>

        {PROJECTS_DATA.map((project, index) => (
          <ProjectBento key={project.title} project={project} index={index} />
        ))}

        <div className="projects-coming reveal reveal-delay-5">
          <span className="pcm-line" />
          <p className="pcm-text">More projects in progress — check GitHub for updates</p>
          <span className="pcm-line" />
        </div>
      </div>
    </section>
  )
}
