'use client'
import Image from "next/image";

import { useState, useEffect } from 'react'
import Head from 'next/head'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFileDownload,
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaInstagram,
} from 'react-icons/fa'

const NAV_ITEMS = ['Home', 'About', 'Resume', 'Projects', 'Contact']
const TYPING_TEXTS = ['Developer', 'Full Stack', 'Designer']
const SKILLS = [
  { name: 'React', percentage: 95 },
  { name: 'Node.js', percentage: 85 },
  { name: 'Express.js', percentage: 90 },
  { name: 'RestFull APIs', percentage: 85 },
  { name: 'MongoDB', percentage: 80 },
  { name: 'MySQL', percentage: 80 },
]
const ABOUT_INFO = [
  { label: 'Profile', value: 'Full Stack / MERN Stack Developer' },
  { label: 'Domain', value: 'MERN & SQL, React, Node.js, MongoDB, HTML, CSS, JavaScript, Tailwindcss' },
  { label: 'Education', value: 'Bachelor of Science in Computer Science' },
  { label: 'Language', value: 'English, Urdu, Pashto' },
  { label: 'Other Skills', value: 'Figma, Web designer, Custom keyboard layout design, GitHub, Online Quran Teacher' },
  { label: 'Interest', value: 'Traveling, Travel Photography, Teaching' },
]
const PROJECTS = [
  {
    title: "Offline sanetory Store Desktop App",
    description: "A comprehensive sanitary store management system designed to operate offline .",
    image: "/sa1.png",
    link: "#",
    tech: "Electronjs + tailwindcss localstorage + sqlite WASM 3"
  },
  {
    title: "Naxi Uk-variation",
    description: "Next.js e-commerce platform with Tailwindcss UI for seamless shopping experiences.",
    image: "/uk1.png",
    link: "https://uk-variation.vercel.app/",
    tech: "Nextjs + tailwindcss"
  },
  {
    title: "ScooterShare Website",
    description: "Full-stack ScooterShare website with responsive UI and real-time booking functionality.",
    image: "/sc4.PNG",
    link: "https://scootershare123.netlify.app",
    tech: "React + CSS + Node.js"
  },
  {
    title: "Cloth Manager PWA",
    description: "Cloth manager PWA for Stock, Orders, Expenses and Profit calculation and Loans tracking. This app is made for cloth shops.",
    image: "/cl1.png",
    link: "https://cloth-manager-brown.vercel.app",
    tech: "Nextjs + Tailwindcss +  PWA"
  },
  {
    title: "Tasty Burger Website",
    description: "Full-stack Tasty Burger website with responsive design and dynamic menu management.",
    image: "/sc5.PNG",
    link: "https://tastyburger123.netlify.app",
    tech: "React + CSS + Node.js"
  },
  {
    title: "Tailor Software Dashboard",
    description: "Tailor Shop dashboard with RESTful APIs for customer, orders, and karigar management.",
    image: "/sc12.PNG",
    link: "https://tailor-software123.netlify.app",
    tech: "React + Redux + Tailwindcss + Node.js + MongoDB"
  },
  {
    title: "Naxi E-commerce",
    description: "Responsive Next.js e-commerce platform with Flowbite UI for seamless shopping experiences.",
    image: "/port1.png",
    link: "https://naxi1234.netlify.app",
    tech: "Next.js + Flowbite UI"
  },
  {
    title: "Online Quran Academy",
    description: "Quran Academy platform with integrated meeting API for live sessions and dashboard.",
    image: "/sc7.PNG",
    link: "https://quranacademy123.netlify.app",
    tech: "React + Tailwindcss + Node.js"
  },
  {
    title: "Balance Manager PWA",
    description: "Progressive Web App for balance management with online/offline functionality.",
    image: "/bm2.PNG",
    link: "https://balancemanager123.vercel.app",
    tech: "Next.js + TypeScript"
  },
  {
    title: "Feedback Calculator App",
    description: "A Next.js and TypeScript app that collects user feedback and calculates results with a real-time dashboard for quick insights.",
    image: "/v1.PNG",
    link: "https://feedback-calculator.vercel.app",
    tech: "Next.js + TypeScript"
  },
  {
    title: "Query App",
    description: "A responsive Next.js application styled with Flowbite UI for managing and resolving queries efficiently with a clean user interface.",
    image: "/query.jpeg",
    link: "#",
    tech: "Next.js + Flowbite UI + lucide-react"
  },
  {
    title: "Data Entry Website",
    description: "Built a Data Entry system with MySQL that supports seamless online data storage and offline persistence using IndexedDB/localStorage.",
    image: "/sc2.PNG",
    link: "https://data-entry-sql123.netlify.app",
    tech: "React + CSS + Node.js + Express + MySQL"
  },

]
const CONTACT_ITEMS = [
  { icon: FaMapMarkerAlt, title: 'Address', content: 'Mardan, Pakistan' },
  { icon: FaPhoneAlt, title: 'Contact Number', content: '+92 3179674898', link: 'tel:+923179674898' },
  { icon: FaEnvelope, title: 'Email Address', content: 'muhammad18349@gmail.com', link: 'mailto:muhammad18349@gmail.com' },
  { icon: FaFileDownload, title: 'Download Resume', content: 'Download CV', link: '/resume/Huzaifa-Ali-Resume.pdf', download: true }
]
const SOCIAL_LINKS = [
  { name: 'LinkedIn', icon: FaLinkedin, link: 'https://www.linkedin.com/in/muhammad-huzaifa-15965626a/' },
  { name: 'GitHub', icon: FaGithub, link: 'https://github.com/Huzaifa1111?tab=repositories' },
  { name: 'Twitter', icon: FaTwitter, link: 'https://twitter.com' },
  { name: 'Instagram', icon: FaInstagram, link: 'https://instagram.com' },
]

const SkillBar = ({ name, percentage }: { name: string; percentage: number }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-sm font-medium">
      <span>{name}</span>
      <span>{percentage}%</span>
    </div>
    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 overflow-hidden">
      <motion.div
        className="bg-indigo-600 h-2 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
    </div>
  </div>
)

const ProjectCard = ({ project }: { project: typeof PROJECTS[0] }) => (
  <motion.a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className="block bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 w-full max-w-sm"
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.02 }}
  >
    <div className="h-48 overflow-hidden">
      <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{project.tech}</p>
      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{project.description}</p>
    </div>
  </motion.a>
)

const SectionHeader = ({ bigText, title, description }: { bigText: string; title: string; description?: string }) => (
  <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
    <h1 className="text-5xl font-bold text-gray-200 dark:text-gray-700 opacity-50 mb-4">{bigText}</h1>
    <h2 className="text-3xl font-semibold mb-6">{title}</h2>
    {description && <p className="text-base max-w-2xl mx-auto leading-relaxed text-gray-600 dark:text-gray-300">{description}</p>}
  </motion.div>
)

const MobileMenu = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    setDarkMode(document.documentElement.classList.contains('dark'))
  }, [isOpen])

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle('dark')
    localStorage.setItem('darkMode', (!darkMode).toString())
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-y-0 right-0 z-50 w-64 bg-white dark:bg-gray-900 shadow-2xl md:hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <span className="text-lg font-semibold text-gray-800 dark:text-white">Menu</span>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="p-4 space-y-3">
              {NAV_ITEMS.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={onClose} className="block py-2 text-gray-700 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 font-medium transition-colors">
                  {item}
                </a>
              ))}
            </nav>
            <div className="border-t border-gray-200 dark:border-gray-700 p-4">
              <button onClick={toggleDarkMode} className="flex w-full items-center justify-between py-2 text-gray-700 dark:text-gray-300">
                <span className="font-medium">Dark Mode</span>
                <div className={`relative inline-block w-10 h-6 rounded-full transition ${darkMode ? 'bg-indigo-600' : 'bg-gray-300'}`}>
                  <span className={`absolute inset-0.5 w-5 h-5 bg-white rounded-full transition-transform ${darkMode ? 'translate-x-full' : ''}`} />
                </div>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
    const isDark = localStorage.getItem('darkMode') === 'true'
    setDarkMode(isDark)
    document.documentElement.classList.toggle('dark', isDark)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const el = document.getElementById('typing-animation')
    if (!el) return

    let idx = 0, char = 0, deleting = false, timer: NodeJS.Timeout
    const type = () => {
      const txt = TYPING_TEXTS[idx]
      el.textContent = deleting ? txt.substring(0, char - 1) : txt.substring(0, char + 1)
      deleting ? char-- : char++
      if (!deleting && char === txt.length) { deleting = true; timer = setTimeout(type, 1000) }
      else if (deleting && char === 0) { deleting = false; idx = (idx + 1) % TYPING_TEXTS.length; timer = setTimeout(type, 500) }
      else timer = setTimeout(type, deleting ? 80 : 120)
    }
    type()
    return () => clearTimeout(timer)
  }, [mounted])

  const toggleDarkMode = () => {
    const next = !darkMode
    setDarkMode(next)
    localStorage.setItem('darkMode', next.toString())
    document.documentElement.classList.toggle('dark', next)
  }

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white dark:bg-gray-900">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gray-900 text-gray-100' : 'bg-white text-gray-900'}`}>
      <Head>
        <title>Huzaifa Ali - Full Stack Developer</title>
        <meta name="description" content="Full Stack Developer specializing in React, Node.js, and modern web technologies" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </Head>

      {/* Navigation */}
      <nav className="px-30 fixed inset-x-0 top-0 z-50 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md shadow-sm">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between py-4">
            <a href="#" className="text-xl font-semibold text-gray-800 dark:text-white">Huzaifa Ali</a>

            <div className="hidden items-center space-x-8 md:flex">
              {NAV_ITEMS.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="font-medium text-gray-700 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 transition-colors">
                  {item}
                </a>
              ))}
              <button onClick={toggleDarkMode} className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors">
                {darkMode ? 'Dark Mode On' : 'Light Mode On'}
              </button>
            </div>

            <button onClick={() => setMobileMenuOpen(true)} className="p-2 rounded-md md:hidden text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      </nav>

      {/* Hero Section */}
      <motion.section id="home" className="px-50 min-h-screen pt-20 bg-gradient-to-br from-indigo-600 to-blue-700 dark:from-gray-800 dark:to-gray-900 text-white">
        <div className="container mx-auto px-6 h-full">
          <div className="flex flex-col lg:flex-row items-center justify-between h-full py-20 gap-12">
            <motion.div className="lg:w-1/2 text-center lg:text-left" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <span className="text-indigo-200 text-lg mb-4 block">Hello!</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                I'm <span className="text-yellow-300">Huzaifa Ali</span>
              </h1>
              <div className="text-2xl md:text-3xl font-semibold mb-6 h-12 flex justify-center lg:justify-start">
                <span id="typing-animation" className="text-yellow-300 border-r-2 border-yellow-300 animate-blink" />
              </div>
              <h2 className="text-xl md:text-2xl mb-8 text-gray-100">A Full Stack Web Developer</h2>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <a href="https://www.linkedin.com/in/muhammad-huzaifa-15965626a/" className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-md transition-all duration-200 hover:scale-105 shadow-md" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a href="https://github.com/Huzaifa1111?tab=repositories" className="bg-transparent border-2 border-indigo-300 hover:bg-indigo-500 hover:border-indigo-500 text-white px-6 py-3 rounded-md transition-all duration-200 hover:scale-105 shadow-md" target="_blank" rel="noopener noreferrer">
                  My Works
                </a>
              </div>
            </motion.div>
            <motion.div className="lg:w-1/2 flex justify-center lg:justify-end" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
              <div className="w-72 h-72 md:w-80 md:h-80 bg-gradient-to-br from-indigo-400 to-blue-500 rounded-full overflow-hidden shadow-xl border-2 border-white/10">
                <img src="/profile.jpg" alt="Huzaifa Ali" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>
      {/* About Section */}
      <motion.section
        id="about"
        className="py-20 bg-gray-50 dark:bg-gray-800"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-6">
          <SectionHeader bigText="About" title="About Me" />

          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <motion.div
                className="flex justify-center"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 w-full max-w-md">
                  <div className="flex flex-col items-center text-center mb-8">
                    <img
                      src="/profile.jpg"
                      alt="Huzaifa Ali"
                      className="w-32 h-32 rounded-xl object-cover shadow-md mb-4"
                    />
                    <div className="space-y-1 text-sm">
                      <p><span className="font-medium">Name: </span>Huzaifa Ali</p>
                      <p><span className="font-medium">Role: </span>Full Stack Developer</p>
                      <p><span className="font-medium">Experience: </span>3 Years</p>
                      <p><span className="font-medium">Location: </span>Mardan, Pakistan</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-center">Skills</h3>
                    {SKILLS.map((skill, index) => (
                      <SkillBar key={index} {...skill} />
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="text-center lg:text-left"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <p className="text-base leading-relaxed mb-6 text-gray-700 dark:text-gray-300">
                  I'm a Full Stack / MERN Stack Developer with 3+ years of experience building scalable, responsive,
                  and user-friendly websites & web apps. I specialize in React, Node.js, Express.js, MongoDB, SQL,
                  Tailwind CSS, JavaScript and create custom dashboards, e-commerce, CRMs, and PWAs.
                </p>

                <div className="space-y-3 mb-8 text-sm">
                  {ABOUT_INFO.map((item, index) => (
                    <div key={index} className="flex flex-col sm:flex-row">
                      <span className="font-medium min-w-28">{item.label}:</span>
                      <span className="sm:ml-2 text-gray-600 dark:text-gray-400">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="text-center lg:text-left">
                  <p className="text-2xl font-semibold mb-4">
                    <span className="text-4xl text-indigo-600">20+</span> Projects completed
                  </p>
                  <a
                    href="https://www.linkedin.com/in/muhammad-huzaifa-15965626a/"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md transition-all duration-200 hover:scale-105 inline-block shadow-md"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Connect on LinkedIn
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        id="projects"
        className="py-20"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-6">
          <SectionHeader
            bigText="Projects"
            title="Projects"
            description="Below are sample projects built with React, MERN Stack, MySQL, and more."
          />

          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
              {PROJECTS.map((project, index) => (
                <ProjectCard key={index} project={project} />
              ))}
            </div>
          </div>

          <div className="text-center mt-16">
            <a
              href="https://github.com/Huzaifa1111?tab=repositories"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-md text-lg transition-all duration-200 hover:scale-105 inline-block shadow-md"
              target="_blank"
              rel="noopener noreferrer"
            >
              View More on GitHub
            </a>
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        className="py-20 bg-indigo-600 text-white"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">10+</div>
                <div className="text-xl">Achievements</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">20+</div>
                <div className="text-xl">Projects</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-xl">Cups of coffee</div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        id="contact"
        className="py-20 bg-gray-50 dark:bg-gray-800"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-6">
          <SectionHeader bigText="Contact" title="Contact Me" description="Reach out via the details below." />

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center mb-12">
              {CONTACT_ITEMS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 text-center w-full max-w-xs">
                    <Icon className="text-3xl mb-4 text-indigo-600" />
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    {item.link ? (
                      <a href={item.link} className="text-indigo-600 hover:text-indigo-800 transition-colors">
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-gray-600 dark:text-gray-400">{item.content}</p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="text-center">
              <h2 className="text-2xl font-semibold mb-8">
                Have a <span className="text-indigo-600">Question?</span>
              </h2>

              <div className="flex justify-center space-x-6 mb-8">
                {SOCIAL_LINKS.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.link}
                      className="text-2xl text-gray-600 dark:text-gray-400 hover:text-indigo-600 transition-all duration-200 hover:scale-110"
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.name}
                    >
                      <Icon />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300 py-12 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-white mb-2">Huzaifa Ali</h3>
              <p className="text-sm text-gray-400">Full Stack Developer | MERN & Modern Web Technologies</p>
              <p className="text-xs text-gray-500 mt-4">© {new Date().getFullYear()} Huzaifa Ali. All rights reserved.</p>
            </div>
            <div className="text-center">
              <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 max-w-xs mx-auto">
                {NAV_ITEMS.map((item) => (
                  <li key={item} className="text-left md:text-center">
                    <a href={`#${item.toLowerCase()}`} className="text-sm font-medium text-gray-400 hover:text-indigo-400 transition-colors inline-block">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-center md:text-right">
              <h4 className="text-lg font-semibold text-white mb-4">Connect With Me</h4>
              <div className="flex justify-center md:justify-end space-x-4">
                {SOCIAL_LINKS.map((s, i) => {
                  const Icon = s.icon
                  return (
                    <a key={i} href={s.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-400 transition-all duration-200 hover:scale-110" aria-label={s.name}>
                      <Icon className="h-6 w-6" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-800 text-center">
            <p className="text-xs text-gray-500">
              Built with <span className="text-indigo-400">Next.js</span> & <span className="text-indigo-400">Tailwind CSS</span> • Deployed on <span className="text-indigo-400">Vercel</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}