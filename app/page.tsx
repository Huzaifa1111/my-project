'use client'

import { useState, useEffect } from 'react'
import Head from 'next/head'

// Data arrays for better maintainability
const NAV_ITEMS = ['Home', 'About', 'Resume', 'Projects', 'Contact']
const TYPING_TEXTS = ['Developer', 'Full Stack', 'Designer']
const SKILLS = [
  { name: 'React', percentage: 95 },
  { name: 'Node.js', percentage: 85 },
  { name: 'Express.js', percentage: 90 },
  { name: 'RestFull APIs', percentage: 85 },
  { name: 'MongoDB', percentage: 80 },
  { name: 'MySQL', percentage: 80 }
]
const ABOUT_INFO = [
  { label: 'Profile', value: 'Full Stack / MERN Stack Developer' },
  { label: 'Domain', value: 'MERN & SQL, React, Node.js, MongoDB, HTML, CSS, JavaScript, Tailwindcss' },
  { label: 'Education', value: 'Bachelor of Science in Computer Science' },
  { label: 'Language', value: 'English, Urdu, Pashto' },
  { label: 'Other Skills', value: 'Figma, Web designer, Custom keyboard layout design, GitHub, Online Quran Teacher' },
  { label: 'Interest', value: 'Traveling, Travel Photography, Teaching' }
]
const PROJECTS = [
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
  }
]
const CONTACT_ITEMS = [
  { icon: '📍', title: 'Address', content: 'Mardan, Pakistan' },
  { icon: '📞', title: 'Contact Number', content: '+92 3179674898', link: 'tel:+923179674898' },
  { icon: '✉️', title: 'Email Address', content: 'muhammad18349@gmail.com', link: 'mailto:muhammad18349@gmail.com' },
  { icon: '📄', title: 'Download Resume', content: 'Download CV', link: '#' }
]
const SOCIAL_LINKS = [
  { name: 'LinkedIn', icon: '💼', link: 'https://www.linkedin.com/in/muhammad-huzaifa-15965626a/' },
  { name: 'GitHub', icon: '🐙', link: 'https://github.com/Huzaifa1111?tab=repositories' },
  { name: 'Twitter', icon: '🐦', link: 'https://twitter.com' },
  { name: 'Instagram', icon: '📷', link: 'https://instagram.com' }
]

// Reusable Components
const SkillBar = ({ name, percentage }: { name: string; percentage: number }) => (
  <div className="space-y-2">
    <div className="flex justify-between">
      <span>{name}</span>
      <span>{percentage}%</span>
    </div>
    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
      <div 
        className="bg-yellow-500 h-2 rounded-full transition-all duration-1000"
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  </div>
)

const ProjectCard = ({ project }: { project: typeof PROJECTS[0] }) => (
  <a 
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className="block bg-white dark:bg-gray-700 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 w-full max-w-sm"
  >
    <div className="h-48 overflow-hidden">
      <div 
        className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-110"
        style={{ backgroundImage: `url(${project.image})` }}
      ></div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{project.tech}</p>
      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{project.description}</p>
    </div>
  </a>
)

const SectionHeader = ({ bigText, title, description }: { bigText: string; title: string; description?: string }) => (
  <div className="text-center mb-16">
    <h1 className="text-6xl font-bold text-gray-300 dark:text-gray-600 opacity-50 mb-4">{bigText}</h1>
    <h2 className="text-3xl font-bold mb-6">{title}</h2>
    {description && <p className="text-lg max-w-3xl mx-auto leading-relaxed">{description}</p>}
  </div>
)

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const isDark = localStorage.getItem('darkMode') === 'true'
    setDarkMode(isDark)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const typingAnimationElement = document.getElementById('typing-animation')
    if (!typingAnimationElement) return

    let currentTextIndex = 0
    let currentCharIndex = 0
    let isDeleting = false
    let timer: NodeJS.Timeout

    const type = () => {
      if (!typingAnimationElement) return
      
      const currentText = TYPING_TEXTS[currentTextIndex]
      
      if (isDeleting) {
        typingAnimationElement.textContent = currentText.substring(0, currentCharIndex - 1)
        currentCharIndex--
      } else {
        typingAnimationElement.textContent = currentText.substring(0, currentCharIndex + 1)
        currentCharIndex++
      }

      if (!isDeleting && currentCharIndex === currentText.length) {
        isDeleting = true
        timer = setTimeout(type, 1000)
      } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false
        currentTextIndex = (currentTextIndex + 1) % TYPING_TEXTS.length
        timer = setTimeout(type, 500)
      } else {
        timer = setTimeout(type, isDeleting ? 100 : 200)
      }
    }

    type()

    return () => clearTimeout(timer)
  }, [mounted])

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    localStorage.setItem('darkMode', newDarkMode.toString())
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      <Head>
        <title>Huzaifa Ali - Full Stack Developer</title>
        <meta name="description" content="Full Stack Developer specializing in React, Node.js, and modern web technologies" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link href="https://fonts.googleapis.com/css?family=Poppins:100,200,300,400,500,600,700,800,900" rel="stylesheet" />
      </Head>

      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-lg z-50 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <a href="#" className="text-xl font-bold text-gray-800 dark:text-white">Huzaifa Ali</a>
            
            <div className="hidden md:flex items-center space-x-8">
              {NAV_ITEMS.map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-800 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
                >
                  {item}
                </a>
              ))}
              <button 
                onClick={toggleDarkMode}
                className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 transition-colors duration-200 hover:scale-110"
                aria-label="Toggle dark mode"
              >
                {darkMode ? '🌙' : '☀️'}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      {/* Hero Section */}
<section id="home" className="min-h-screen pt-20 bg-gradient-to-br from-blue-600 to-purple-700 dark:from-gray-800 dark:to-gray-900 text-white">
  <div className="container mx-auto px-40 h-full">
    <div className="flex flex-col lg:flex-row items-center justify-between h-full py-20">
      {/* Text Content */}
      <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
        <span className="text-blue-200 text-lg mb-4 block">Hello!</span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          I'm <span className="text-yellow-400 block lg:inline">Huzaifa Ali</span>
        </h1>
        
        <div className="text-2xl md:text-3xl font-bold mb-6 h-12 flex justify-center lg:justify-start">
          <span id="typing-animation" className="text-yellow-400"></span>
        </div>

        <h2 className="text-xl md:text-2xl mb-8 text-gray-200">A Full Stack Web Developer</h2>
        
        <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
          <a 
            href="https://www.linkedin.com/in/muhammad-huzaifa-15965626a/"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a 
            href="https://github.com/Huzaifa1111?tab=repositories"
            className="bg-white/10 hover:bg-white hover:text-blue-600 text-white px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105 border-2 border-white/30 shadow-lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            My Works
          </a>
        </div>
      </div>
      
      {/* Image Content */}
      <div className="lg:w-1/2 flex justify-center lg:justify-end">
        <div className="relative">
          <div className="w-80 h-80 md:w-96 md:h-96 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full overflow-hidden shadow-2xl border-4 border-white/20">
            <img 
              src="/sc8.Jpeg" 
              alt="Huzaifa Ali"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full mix-blend-multiply opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-pink-400 rounded-full mix-blend-multiply opacity-20 animate-pulse delay-1000"></div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <SectionHeader bigText="About" title="About Me" />
          
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="flex justify-center">
                <div className="bg-white dark:bg-gray-700 rounded-2xl shadow-xl p-8 w-full max-w-md">
                  <div className="flex flex-col items-center text-center mb-8">
                    <img 
                      src="/sc8.Jpeg" 
                      alt="Huzaifa Ali"
                      className="w-32 h-32 rounded-2xl object-cover shadow-lg mb-4"
                    />
                    <div className="space-y-1">
                      <p><span className="font-semibold">Name: </span>Huzaifa Ali</p>
                      <p><span className="font-semibold">Role: </span>Full Stack Developer</p>
                      <p><span className="font-semibold">Experience: </span>3 Years</p>
                      <p><span className="font-semibold">Location: </span>Mardan, Pakistan</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-center">Skills</h3>
                    {SKILLS.map((skill, index) => (
                      <SkillBar key={index} {...skill} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-center lg:text-left">
                <p className="text-lg leading-relaxed mb-6">
                  👋 I'm a Full Stack / MERN Stack Developer with 3+ years of experience building scalable, responsive,
                  and user-friendly websites & web apps. I specialize in React, Node.js, Express.js, MongoDB, SQL,
                  Tailwind CSS, JavaScript and create custom dashboards, e-commerce, CRMs, and PWAs.
                </p>

                <div className="space-y-3 mb-8">
                  {ABOUT_INFO.map((item, index) => (
                    <div key={index} className="flex flex-col sm:flex-row">
                      <span className="font-semibold min-w-24">{item.label}:</span>
                      <span className="sm:ml-2">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="text-center lg:text-left">
                  <p className="text-2xl font-bold mb-4">
                    <span className="text-4xl text-blue-600">20+</span> Projects completed
                  </p>
                  <a 
                    href="https://www.linkedin.com/in/muhammad-huzaifa-15965626a/"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105 inline-block"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader 
            bigText="Projects" 
            title="Projects" 
            description="Below are the sample projects on React, MERN Stack, MySQL etc."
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
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg transition-all duration-200 hover:scale-105 inline-block"
              target="_blank"
              rel="noopener noreferrer"
            >
              View More on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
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
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <SectionHeader bigText="Contact" title="Contact Me" description="Below are the details to reach out to me!" />

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center mb-12">
              {CONTACT_ITEMS.map((item, index) => (
                <div key={index} className="bg-white dark:bg-gray-700 rounded-2xl shadow-lg p-6 text-center w-full max-w-xs">
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  {item.link ? (
                    <a href={item.link} className="text-blue-600 hover:text-blue-800 dark:text-blue-400 transition-colors">
                      {item.content}
                    </a>
                  ) : (
                    <p>{item.content}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="text-center">
              <h2 className="text-2xl font-bold mb-8">
                Have a <span className="text-blue-600">Question?</span>
              </h2>
              
              <div className="flex justify-center space-x-6 mb-8">
                {SOCIAL_LINKS.map((social, index) => (
                  <a 
                    key={index}
                    href={social.link}
                    className="text-2xl hover:text-blue-600 transition-all duration-200 hover:scale-110"
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 text-center">
        <div className="container mx-auto px-4">
          <p className="text-lg">
            © {new Date().getFullYear()} Huzaifa Ali. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}