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

const NAV_ITEMS = ['Home', 'About', 'Projects', 'Contact']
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
  { label: 'Other Skills', value: 'Figma, Web designer, Custom keyboard layout design, GitHub' },
  { label: 'Interest', value: 'Traveling, Travel Photography, Teaching' },
]
const PROJECTS = [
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
    <div className="flex justify-between text-sm font-medium text-slate-700 dark:text-slate-300">
      <span>{name}</span>
      <span className="text-violet-600 dark:text-violet-400">{percentage}%</span>
    </div>
    <div className="w-full bg-slate-200 dark:bg-slate-700/50 rounded-full h-2.5 overflow-hidden">
      <motion.div
        className="bg-gradient-to-r from-violet-600 to-fuchsia-500 h-full rounded-full"
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true }}
      />
    </div>
  </div>
)

const ProjectCard = ({ project }: { project: typeof PROJECTS[0] }) => (
  <motion.a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className="group block bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-700/50 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-violet-500/10 transition-all duration-300 w-full"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    whileHover={{ y: -5 }}
  >
    <div className="h-56 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold mb-2 text-slate-800 dark:text-slate-100 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">{project.title}</h3>
      <p className="text-xs font-semibold text-violet-600 dark:text-violet-400 mb-3 uppercase tracking-wider">{project.tech}</p>
      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed line-clamp-3">{project.description}</p>
    </div>
  </motion.a>
)

const SectionHeader = ({ subtitle, title, description }: { subtitle: string; title: string; description?: string }) => (
  <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
    <span className="text-violet-600 dark:text-violet-400 font-semibold tracking-wider uppercase text-sm">{subtitle}</span>
    <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-slate-900 dark:text-white">{title}</h2>
    {description && <p className="text-base max-w-2xl mx-auto text-slate-600 dark:text-slate-400">{description}</p>}
    <div className="w-20 h-1 bg-gradient-to-r from-violet-600 to-fuchsia-500 mx-auto mt-6 rounded-full" />
  </motion.div>
)

const MobileMenu = ({ isOpen, onClose, darkMode, toggleDarkMode }: { isOpen: boolean; onClose: () => void, darkMode: boolean, toggleDarkMode: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 w-64 bg-white dark:bg-slate-900 shadow-2xl md:hidden flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800">
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-fuchsia-600">Menu</span>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="p-6 flex-1 space-y-4">
              {NAV_ITEMS.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={onClose} className="block text-lg font-medium text-slate-700 hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-400 transition-colors">
                  {item}
                </a>
              ))}
            </nav>
            <div className="p-6 border-t border-slate-200 dark:border-slate-800">
              <button onClick={toggleDarkMode} className="flex w-full items-center justify-between py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                <span className="font-medium">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                {darkMode ? (
                  <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" /></svg>
                ) : (
                  <svg className="w-5 h-5 text-slate-500" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
                )}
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
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setMounted(true)
    const isDark = localStorage.getItem('darkMode') === 'true'
    setDarkMode(isDark)
    document.documentElement.classList.toggle('dark', isDark)
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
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
      if (!deleting && char === txt.length) { deleting = true; timer = setTimeout(type, 1500) }
      else if (deleting && char === 0) { deleting = false; idx = (idx + 1) % TYPING_TEXTS.length; timer = setTimeout(type, 500) }
      else timer = setTimeout(type, deleting ? 50 : 100)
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
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="w-16 h-16 border-4 border-violet-200 border-t-violet-600 rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen transition-colors duration-500 font-sans ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <Head>
        <title>Huzaifa Ali - Full Stack Developer</title>
        <meta name="description" content="Full Stack Developer specializing in React, Node.js, and modern web technologies" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Navigation */}
      <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg shadow-sm border-b border-slate-200/50 dark:border-slate-800/50 py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between">
            <a href="#" className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-fuchsia-600 tracking-tighter">
              HA.
            </a>

            <div className="hidden items-center space-x-1 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md px-2 py-1 rounded-full border border-slate-200/50 dark:border-slate-700/50 md:flex shadow-sm">
              {NAV_ITEMS.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="px-4 py-2 rounded-full text-sm font-medium text-slate-700 hover:text-violet-600 hover:bg-violet-50 dark:text-slate-300 dark:hover:text-violet-400 dark:hover:bg-slate-700/50 transition-all">
                  {item}
                </a>
              ))}
            </div>
            
            <div className="hidden md:flex items-center">
              <button onClick={toggleDarkMode} className="p-2.5 rounded-full bg-white/80 hover:bg-slate-100 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 shadow-sm border border-slate-200/50 dark:border-slate-700/50 transition-all hover:scale-105 active:scale-95">
                {darkMode ? (
                  <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" /></svg>
                ) : (
                  <svg className="w-5 h-5 text-slate-600" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
                )}
              </button>
            </div>

            <button onClick={() => setMobileMenuOpen(true)} className="p-2 rounded-xl md:hidden text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-slate-800/80 border border-slate-200/50 dark:border-slate-700/50 shadow-sm">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      </nav>

      {/* Hero Section */}
      <motion.section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-violet-600/20 dark:bg-violet-900/30 blur-[120px]" />
          <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-fuchsia-600/20 dark:bg-fuchsia-900/30 blur-[120px]" />
          <div className="absolute -bottom-[10%] left-[20%] w-[50%] h-[50%] rounded-full bg-blue-600/10 dark:bg-blue-900/20 blur-[120px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16 lg:gap-8">
            <motion.div className="w-full lg:w-3/5 text-center lg:text-left" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.5 }} className="inline-block mb-4 px-4 py-1.5 rounded-full bg-violet-100 dark:bg-violet-900/30 border border-violet-200 dark:border-violet-700/30 text-violet-700 dark:text-violet-300 font-medium text-sm">
                👋 Welcome to my portfolio
              </motion.div>
              <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-[1.1] tracking-tight">
                Hi, I'm <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-500">
                  Huzaifa Ali
                </span>
              </h1>
              <div className="text-2xl md:text-4xl font-bold mb-6 h-12 flex justify-center lg:justify-start text-slate-700 dark:text-slate-200">
                A passionate&nbsp;<span id="typing-animation" className="text-violet-600 dark:text-violet-400 border-r-4 border-violet-600 dark:border-violet-400 animate-blink" />
              </div>
              <p className="text-lg md:text-xl mb-10 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                I build scalable, modern, and beautiful web applications with a focus on seamless user experiences and robust architectures.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a href="#contact" className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/25 hover:-translate-y-1 text-center">
                  Let's Talk
                </a>
                <a href="#projects" className="bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:shadow-md hover:-translate-y-1 text-center">
                  View My Work
                </a>
              </div>
            </motion.div>
            
            <motion.div className="w-full lg:w-2/5 flex justify-center" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-violet-600 to-fuchsia-500 rounded-full blur-2xl opacity-40 animate-pulse"></div>
                <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[26rem] lg:h-[26rem] rounded-full p-2 bg-gradient-to-tr from-violet-500 to-fuchsia-500">
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-slate-50 dark:border-slate-900 bg-slate-200 dark:bg-slate-800 relative group">
                    <img src="/profile.jpg" alt="Huzaifa Ali" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-violet-600/10 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                </div>
                
                {/* Floating Badges */}
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="absolute top-10 -left-10 bg-white dark:bg-slate-800 p-3 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xl">⚛️</div>
                  <div className="font-bold text-sm dark:text-white">React</div>
                </motion.div>
                
                <motion.div animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }} className="absolute bottom-10 -right-8 bg-white dark:bg-slate-800 p-3 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xl">🍃</div>
                  <div className="font-bold text-sm dark:text-white">Node.js</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section className="py-12 border-y border-slate-200/50 dark:border-slate-800/50 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm relative z-10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-200/50 dark:divide-slate-800/50">
            {[
              { label: 'Years Experience', value: '3+' },
              { label: 'Projects Completed', value: '20+' },
              { label: 'Happy Clients', value: '15+' },
              { label: 'Cups of Coffee', value: '500+' }
            ].map((stat, i) => (
              <div key={i} className="text-center px-4">
                <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-600 mb-2">{stat.value}</div>
                <div className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* About Section */}
      <section id="about" className="py-24 relative z-10">
        <div className="container mx-auto px-6">
          <SectionHeader subtitle="Discover" title="About Me" />

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <motion.div className="lg:col-span-5" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <div className="bg-white dark:bg-slate-800/80 backdrop-blur-md rounded-3xl shadow-xl border border-slate-200 dark:border-slate-700 p-8 sticky top-32">
                <h3 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-900/50 text-violet-600 flex items-center justify-center">💻</span>
                  Technical Skills
                </h3>
                <div className="space-y-6">
                  {SKILLS.map((skill, index) => (
                    <SkillBar key={index} {...skill} />
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div className="lg:col-span-7" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <div className="prose prose-lg dark:prose-invert max-w-none mb-10">
                <h3 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white leading-tight">
                  Crafting digital experiences with <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-600">passion and precision.</span>
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                  I'm a Full Stack / MERN Stack Developer with 3+ years of experience building scalable, responsive, and user-friendly web applications. My journey in web development has led me to specialize in modern technologies like React, Node.js, Next.js, and MongoDB.
                </p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg mt-4">
                  Whether it's building complex custom dashboards, high-converting e-commerce platforms, or robust PWAs, I focus on delivering clean code and exceptional user experiences.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 mb-10">
                {ABOUT_INFO.map((item, index) => (
                  <div key={index} className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-700/50 p-5 rounded-2xl hover:shadow-md transition-shadow">
                    <div className="text-sm font-semibold text-violet-600 dark:text-violet-400 mb-1">{item.label}</div>
                    <div className="text-slate-800 dark:text-slate-200 font-medium">{item.value}</div>
                  </div>
                ))}
              </div>

              <a href="/resume/Huzaifa-Ali-Resume.pdf" download className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:-translate-y-1">
                <FaFileDownload className="text-xl" /> Download Resume
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-slate-100/50 dark:bg-slate-900/50 relative z-10">
        <div className="container mx-auto px-6">
          <SectionHeader subtitle="Portfolio" title="Featured Projects" description="A showcase of my recent work, highlighting my expertise in web development and modern tech stacks." />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {PROJECTS.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>

          <div className="text-center">
            <a href="https://github.com/Huzaifa1111?tab=repositories" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-xl hover:border-violet-500/50 hover:-translate-y-1">
              <FaGithub className="text-xl" /> View All Projects on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative z-10 overflow-hidden">
        {/* Background glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/20 blur-[120px] rounded-t-full pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeader subtitle="Get in touch" title="Let's Work Together" description="I'm currently available for freelance work and open to new opportunities. Let's build something amazing." />

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {CONTACT_ITEMS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }} className="bg-white dark:bg-slate-800/80 backdrop-blur-md rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 p-8 text-center hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300 hover:-translate-y-2 group">
                    <div className="w-16 h-16 mx-auto bg-violet-50 dark:bg-violet-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-violet-600 transition-all duration-300">
                      <Icon className="text-2xl text-violet-600 dark:text-violet-400 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold mb-3 text-slate-900 dark:text-white">{item.title}</h3>
                    {item.link ? (
                      <a href={item.link} className="text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 font-medium transition-colors">
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-slate-600 dark:text-slate-400 font-medium">{item.content}</p>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="bg-white dark:bg-slate-800/80 backdrop-blur-md rounded-3xl shadow-xl border border-slate-200 dark:border-slate-700 p-8 md:p-12 text-center max-w-3xl mx-auto">
              <h3 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Ready to start a project?</h3>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                Send me an email and let's discuss how we can bring your ideas to life.
              </p>
              <a href="mailto:muhammad18349@gmail.com" className="inline-block bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/25 hover:-translate-y-1">
                Say Hello 👋
              </a>
              
              <div className="mt-12 flex justify-center space-x-6">
                {SOCIAL_LINKS.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a key={index} href={social.link} className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400 flex items-center justify-center hover:bg-violet-600 hover:text-white dark:hover:bg-violet-600 dark:hover:text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1 shadow-sm" target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                      <Icon className="text-xl" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 relative z-10 pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-2">
              <a href="#" className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-fuchsia-600 mb-6 inline-block tracking-tighter">
                Huzaifa Ali.
              </a>
              <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-sm leading-relaxed">
                A dedicated Full Stack Developer creating digital solutions that help businesses grow and succeed in the modern web landscape.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {NAV_ITEMS.map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors font-medium">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Contact Info</h4>
              <ul className="space-y-3 text-slate-600 dark:text-slate-400 font-medium">
                <li>Mardan, Pakistan</li>
                <li><a href="tel:+923179674898" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">+92 3179674898</a></li>
                <li><a href="mailto:muhammad18349@gmail.com" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">muhammad18349@gmail.com</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">
              © {new Date().getFullYear()} Huzaifa Ali. All rights reserved.
            </p>
            <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">
              Designed & Built with <span className="text-violet-600 dark:text-violet-400">Next.js</span> & <span className="text-violet-600 dark:text-violet-400">Tailwind</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}