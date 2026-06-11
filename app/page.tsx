'use client'
import { useState, useEffect, useRef } from 'react'
import {
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFileDownload,
  FaLinkedin, FaGithub, FaTwitter, FaInstagram,
  FaExternalLinkAlt, FaArrowRight, FaMoon, FaSun, FaTimes, FaBars,
} from 'react-icons/fa'
import { motion, AnimatePresence } from 'framer-motion'

/* ============================
   DATA
============================ */
const NAV_ITEMS = ['Home', 'About', 'Projects', 'Contact']
const TYPING_TEXTS = ['Full Stack Developer', 'MERN Stack Expert', 'UI/UX Enthusiast', 'Problem Solver']

const SKILLS = [
  { name: 'React / Next.js', pct: 95 },
  { name: 'Node.js / Express', pct: 88 },
  { name: 'MongoDB / MySQL', pct: 82 },
  { name: 'TypeScript', pct: 80 },
  { name: 'Tailwind CSS', pct: 93 },
  { name: 'RESTful APIs', pct: 90 },
]

const ABOUT_DETAILS = [
  { label: 'Profile', value: 'Full Stack / MERN Stack Developer' },
  { label: 'Education', value: 'BSc Computer Science' },
  { label: 'Language', value: 'English · Urdu · Pashto' },
  { label: 'Location', value: 'Mardan, Pakistan' },
  { label: 'Skills', value: 'Figma · GitHub · PWA · Electron.js' },
  { label: 'Interests', value: 'Travel Photography · Teaching' },
]

const PROJECTS = [
  { title: 'Offline Sanatory Store', desc: 'Comprehensive offline desktop app for sanitary store management with SQLite storage.', image: '/sa1.png', link: '#', tech: ['Electron.js', 'Tailwind', 'SQLite'] },
  { title: 'Naxi UK-Variation', desc: 'Next.js e-commerce platform with Tailwind UI for seamless shopping experiences.', image: '/uk1.png', link: 'https://uk-variation.vercel.app/', tech: ['Next.js', 'Tailwind'] },
  { title: 'ScooterShare', desc: 'Full-stack booking website with responsive UI and real-time functionality.', image: '/sc4.PNG', link: 'https://scootershare123.netlify.app', tech: ['React', 'Node.js', 'CSS'] },
  { title: 'Cloth Manager PWA', desc: 'PWA for stock, orders, expenses, profit calculation and loan tracking for cloth shops.', image: '/cl1.png', link: 'https://cloth-manager-brown.vercel.app', tech: ['Next.js', 'Tailwind', 'PWA'] },
  { title: 'Tasty Burger', desc: 'Full-stack restaurant website with responsive design and dynamic menu management.', image: '/sc5.PNG', link: 'https://tastyburger123.netlify.app', tech: ['React', 'CSS', 'Node.js'] },
  { title: 'Tailor Dashboard', desc: 'Tailor shop dashboard with RESTful APIs for customers, orders and karigar management.', image: '/sc12.PNG', link: 'https://tailor-software123.netlify.app', tech: ['React', 'Redux', 'MongoDB'] },
  { title: 'Naxi E-Commerce', desc: 'Responsive Next.js e-commerce with Flowbite UI for seamless shopping experiences.', image: '/port1.png', link: 'https://naxi1234.netlify.app', tech: ['Next.js', 'Flowbite'] },
  { title: 'Online Quran Academy', desc: 'Quran Academy platform with integrated meeting API for live sessions and dashboard.', image: '/sc7.PNG', link: 'https://quranacademy123.netlify.app', tech: ['React', 'Tailwind', 'Node.js'] },
  { title: 'Balance Manager PWA', desc: 'Progressive Web App for balance management with online/offline functionality.', image: '/bm2.PNG', link: 'https://balancemanager123.vercel.app', tech: ['Next.js', 'TypeScript'] },
  { title: 'Feedback Calculator', desc: 'Next.js app that collects user feedback and calculates results with a real-time dashboard.', image: '/v1.PNG', link: 'https://feedback-calculator.vercel.app', tech: ['Next.js', 'TypeScript'] },
  { title: 'Query App', desc: 'Responsive Next.js application for managing and resolving queries with a clean interface.', image: '/query.jpeg', link: '#', tech: ['Next.js', 'Flowbite', 'Lucide'] },
  { title: 'Data Entry System', desc: 'Data Entry system with MySQL supporting online storage and offline IndexedDB persistence.', image: '/sc2.PNG', link: 'https://data-entry-sql123.netlify.app', tech: ['React', 'MySQL', 'Node.js'] },
]

const CONTACT_ITEMS = [
  { icon: FaMapMarkerAlt, label: 'Address', value: 'Mardan, Pakistan', href: undefined },
  { icon: FaPhoneAlt, label: 'Phone', value: '+92 317 9674898', href: 'tel:+923179674898' },
  { icon: FaEnvelope, label: 'Email', value: 'muhammad18349@gmail.com', href: 'mailto:muhammad18349@gmail.com' },
  { icon: FaFileDownload, label: 'Resume', value: 'Download CV', href: '/resume/Huzaifa-Ali-Resume.pdf' },
]

const SOCIAL_LINKS = [
  { name: 'LinkedIn', icon: FaLinkedin, href: 'https://www.linkedin.com/in/muhammad-huzaifa-15965626a/' },
  { name: 'GitHub', icon: FaGithub, href: 'https://github.com/Huzaifa1111?tab=repositories' },
  { name: 'Twitter', icon: FaTwitter, href: 'https://twitter.com' },
  { name: 'Instagram', icon: FaInstagram, href: 'https://instagram.com' },
]

/* ============================
   ANIMATION VARIANTS
============================ */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] } },
}
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
}
const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] } },
}
const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] } },
}

/* ============================
   SKILL BAR COMPONENT
============================ */
function SkillBar({ name, pct }: { name: string; pct: number }) {
  const [width, setWidth] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setWidth(pct); obs.disconnect() } },
      { threshold: 0.3 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [pct])
  return (
    <div className="skill-item" ref={ref}>
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span className="skill-pct">{pct}%</span>
      </div>
      <div className="skill-track">
        <div className="skill-fill" style={{ width: `${width}%` }} />
      </div>
    </div>
  )
}

/* ============================
   PROJECT CARD
============================ */
function ProjectCard({ p, i }: { p: typeof PROJECTS[0]; i: number }) {
  return (
    <motion.a
      href={p.link}
      target="_blank"
      rel="noopener noreferrer"
      className="project-card"
      variants={fadeUp}
      whileHover={{ y: -6 }}
    >
      <div className="project-img-wrap">
        <img src={p.image} alt={p.title} className="project-img" loading="lazy" />
        <div className="project-overlay">
          <div className="project-overlay-btn">
            <FaExternalLinkAlt style={{ fontSize: '0.75rem' }} />
            View Project
          </div>
        </div>
      </div>
      <div className="project-body">
        <h3 className="project-title">{p.title}</h3>
        <p className="project-desc">{p.desc}</p>
        <div className="project-tech">
          {p.tech.map(t => <span key={t} className="project-tech-tag">{t}</span>)}
        </div>
      </div>
    </motion.a>
  )
}

/* ============================
   MOBILE MENU
============================ */
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="mobile-menu-panel"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28 }}
          >
            <div className="mobile-menu-header">
              <span className="nav-logo">HA.</span>
              <button className="mobile-close-btn" onClick={onClose}><FaTimes /></button>
            </div>
            <nav className="mobile-nav-links">
              {NAV_ITEMS.map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} className="mobile-nav-link" onClick={onClose}>
                  {item}
                </a>
              ))}
            </nav>
            <div style={{ marginTop: 'auto' }}>
              <div className="social-bar" style={{ justifyContent: 'flex-start' }}>
                {SOCIAL_LINKS.map(s => (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="social-link" aria-label={s.name}>
                    <s.icon />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

/* ============================
   MAIN PAGE
============================ */
export default function Portfolio() {
  const [light, setLight] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('theme')
    const isLight = saved === 'light'
    setLight(isLight)
    document.body.classList.toggle('light', isLight)
  }, [])

  // Typing animation
  useEffect(() => {
    if (!mounted) return
    const el = document.getElementById('typing-text')
    if (!el) return
    let idx = 0, char = 0, deleting = false
    let timer: NodeJS.Timeout
    const type = () => {
      const txt = TYPING_TEXTS[idx]
      el.textContent = deleting ? txt.slice(0, char - 1) : txt.slice(0, char + 1)
      deleting ? char-- : char++
      if (!deleting && char === txt.length) { deleting = true; timer = setTimeout(type, 1200) }
      else if (deleting && char === 0) { deleting = false; idx = (idx + 1) % TYPING_TEXTS.length; timer = setTimeout(type, 400) }
      else timer = setTimeout(type, deleting ? 55 : 95)
    }
    timer = setTimeout(type, 600)
    return () => clearTimeout(timer)
  }, [mounted])

  const toggleTheme = () => {
    const next = !light
    setLight(next)
    localStorage.setItem('theme', next ? 'light' : 'dark')
    document.body.classList.toggle('light', next)
  }

  if (!mounted) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0f', color: '#6c63ff', fontSize: '1.1rem', fontWeight: 600 }}>
      Loading...
    </div>
  )

  return (
    <>
      {/* Ambient BG */}
      <div className="bg-grid" />
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      {/* ====== NAV ====== */}
      <nav className="nav">
        <div className="nav-inner">
          <a href="#home" className="nav-logo">HA.</a>
          <ul className="nav-links">
            {NAV_ITEMS.map(item => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>
              </li>
            ))}
          </ul>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button className="theme-btn" onClick={toggleTheme} title="Toggle theme">
              {light ? <FaMoon style={{ fontSize: '0.85rem' }} /> : <FaSun style={{ fontSize: '0.85rem' }} />}
              {light ? 'Dark' : 'Light'}
            </button>
            <button
              className="mobile-close-btn"
              onClick={() => setMenuOpen(true)}
              style={{ display: 'none' }}
              id="hamburger-btn"
              aria-label="Open menu"
            >
              <FaBars />
            </button>
          </div>
          {/* Inline style to show hamburger on mobile */}
          <style>{`@media(max-width:768px){#hamburger-btn{display:flex!important;}}`}</style>
        </div>
        <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      </nav>

      {/* ====== HERO ====== */}
      <section id="home" className="hero">
        <div className="hero-inner">
          {/* Text side */}
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.div variants={fadeLeft} className="hero-badge">
              Available for freelance work
            </motion.div>
            <motion.h1 variants={fadeLeft} className="heading-xl">
              I'm{' '}
              <span className="text-gradient">Huzaifa Ali</span>
            </motion.h1>
            <motion.div variants={fadeLeft} style={{ marginTop: '1rem', marginBottom: '1rem', fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)', fontWeight: 700, color: 'var(--text-secondary)', minHeight: '2rem' }}>
              <span id="typing-text" className="typing-cursor" />
            </motion.div>
            <motion.p variants={fadeLeft} style={{ color: 'var(--text-secondary)', maxWidth: '480px', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Full Stack / MERN Stack Developer with <strong style={{ color: 'var(--text-primary)' }}>3+ years</strong> building scalable
              web apps, custom dashboards, e-commerce platforms, and PWAs.
            </motion.p>

            <motion.div variants={fadeLeft} className="hero-cta-group">
              <a href="https://www.linkedin.com/in/muhammad-huzaifa-15965626a/" target="_blank" rel="noopener noreferrer" className="btn-primary">
                <span>Connect on LinkedIn</span>
                <FaArrowRight style={{ fontSize: '0.8rem' }} />
              </a>
              <a href="https://github.com/Huzaifa1111?tab=repositories" target="_blank" rel="noopener noreferrer" className="btn-outline">
                View My Work
              </a>
            </motion.div>

            <motion.div variants={fadeLeft} className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-num">20+</span>
                <span className="hero-stat-label">Projects</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-num">3+</span>
                <span className="hero-stat-label">Years Exp.</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-num">100%</span>
                <span className="hero-stat-label">Committed</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Avatar side */}
          <motion.div
            className="hero-avatar-wrap"
            variants={fadeRight}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.3 }}
          >
            <div className="hero-avatar-ring">
              <img src="/profile.jpg" alt="Huzaifa Ali" className="hero-avatar-img" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====== ABOUT ====== */}
      <section id="about" className="section">
        <div className="section-inner">
          <motion.div className="section-header" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <span className="section-tag">About Me</span>
            <h2 className="section-title">Who I Am</h2>
            <p className="section-desc">Passionate developer crafting elegant digital experiences with clean code and modern design principles.</p>
          </motion.div>

          <div className="about-grid">
            {/* Profile card */}
            <motion.div variants={fadeLeft} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <div className="glass-card about-card">
                <img src="/profile.jpg" alt="Huzaifa Ali" className="about-avatar" />
                <div className="about-name">Huzaifa Ali</div>
                <div className="about-role">Full Stack Developer</div>
                <div className="about-divider" />
                <div className="about-meta">
                  {ABOUT_DETAILS.map(d => (
                    <div key={d.label} className="about-meta-row">
                      <span className="about-meta-label">{d.label}</span>
                      <span className="about-meta-value">{d.value}</span>
                    </div>
                  ))}
                </div>
                <div className="about-divider" />
                <div className="skills-section" style={{ width: '100%' }}>
                  <div className="skills-title">Technical Skills</div>
                  {SKILLS.map(s => <SkillBar key={s.name} name={s.name} pct={s.pct} />)}
                </div>
              </div>
            </motion.div>

            {/* Content side */}
            <motion.div className="about-content" variants={fadeRight} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <p className="about-bio">
                I'm a passionate Full Stack Developer with over <strong>3 years of hands-on experience</strong> building
                production-ready applications. I specialize in the MERN stack and modern web technologies,
                crafting everything from real-time dashboards to offline-capable PWAs. I care deeply about
                performance, clean architecture, and user experience.
              </p>

              <div className="about-info-grid">
                <div className="about-info-item">
                  <div className="about-info-item-label">Stack</div>
                  <div className="about-info-item-value">MERN · SQL · TypeScript</div>
                </div>
                <div className="about-info-item">
                  <div className="about-info-item-label">Frontend</div>
                  <div className="about-info-item-value">React · Next.js · Tailwind</div>
                </div>
                <div className="about-info-item">
                  <div className="about-info-item-label">Backend</div>
                  <div className="about-info-item-value">Node.js · Express · REST</div>
                </div>
                <div className="about-info-item">
                  <div className="about-info-item-label">Database</div>
                  <div className="about-info-item-value">MongoDB · MySQL · SQLite</div>
                </div>
                <div className="about-info-item">
                  <div className="about-info-item-label">Tools</div>
                  <div className="about-info-item-value">Figma · GitHub · Vercel</div>
                </div>
                <div className="about-info-item">
                  <div className="about-info-item-label">Specialty</div>
                  <div className="about-info-item-value">PWA · Electron · CRMs</div>
                </div>
              </div>

              <div className="about-counts">
                <div className="about-count">
                  <span className="about-count-num">20+</span>
                  <span className="about-count-label">Projects Completed</span>
                </div>
                <div className="about-count">
                  <span className="about-count-num">3+</span>
                  <span className="about-count-label">Years Experience</span>
                </div>
                <div className="about-count">
                  <span className="about-count-num">10+</span>
                  <span className="about-count-label">Technologies</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <a
                  href="https://www.linkedin.com/in/muhammad-huzaifa-15965626a/"
                  target="_blank" rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>Connect on LinkedIn</span>
                  <FaLinkedin />
                </a>
                <a href="#contact" className="btn-outline">Get In Touch</a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====== STATS ====== */}
      <section className="stats-section">
        <div className="stats-bg" />
        <motion.div
          className="stats-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {[
            { num: '20+', label: 'Projects Delivered' },
            { num: '3+', label: 'Years of Experience' },
            { num: '10+', label: 'Tech Achievements' },
          ].map(s => (
            <motion.div key={s.label} className="stat-item" variants={fadeUp}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ====== PROJECTS ====== */}
      <section id="projects" className="section">
        <div className="section-inner">
          <motion.div className="section-header" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <span className="section-tag">Portfolio</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-desc">A showcase of real-world applications built with modern tech stacks across diverse domains.</p>
          </motion.div>

          <motion.div
            className="projects-grid"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
          >
            {PROJECTS.map((p, i) => <ProjectCard key={i} p={p} i={i} />)}
          </motion.div>

          <motion.div
            style={{ textAlign: 'center', marginTop: '3rem' }}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <a
              href="https://github.com/Huzaifa1111?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <span>View All on GitHub</span>
              <FaGithub />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ====== CONTACT ====== */}
      <section id="contact" className="section" style={{ background: 'rgba(108,99,255,0.02)' }}>
        <div className="section-inner">
          <motion.div className="section-header" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <span className="section-tag">Get In Touch</span>
            <h2 className="section-title">Contact Me</h2>
            <p className="section-desc">Have a project in mind or want to collaborate? I'd love to hear from you.</p>
          </motion.div>

          <motion.div
            className="contact-grid"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {CONTACT_ITEMS.map((item) => {
              const Icon = item.icon
              const inner = (
                <motion.div variants={fadeUp}>
                  <div className="contact-icon"><Icon /></div>
                  <div className="contact-title">{item.label}</div>
                  <div className="contact-value">{item.value}</div>
                </motion.div>
              )
              return item.href ? (
                <a key={item.label} href={item.href} className="contact-card" target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                  {inner}
                </a>
              ) : (
                <div key={item.label} className="contact-card">{inner}</div>
              )
            })}
          </motion.div>

          <motion.div
            style={{ textAlign: 'center', marginTop: '1rem' }}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-secondary)' }}>
              Find me on social media
            </h3>
            <div className="social-bar">
              {SOCIAL_LINKS.map(s => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="social-link" aria-label={s.name}>
                  <s.icon />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====== FOOTER ====== */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-logo">Huzaifa Ali</div>
          <p className="footer-tagline">Full Stack Developer · MERN Stack · Modern Web Technologies</p>
          <nav className="footer-links">
            {NAV_ITEMS.map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="footer-link">{item}</a>
            ))}
          </nav>
          <p className="footer-copy">
            © {new Date().getFullYear()} Huzaifa Ali · Built with Next.js & deployed on Vercel
          </p>
        </div>
      </footer>
    </>
  )
}