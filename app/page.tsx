'use client'

import { useEffect, useState } from 'react'
import {
  User,
  Briefcase,
  Code,
  GraduationCap,
  Terminal,
  Mail,
} from 'lucide-react'
import Sidebar from './components/Sidebar'
import Home from './components/Home'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import AIAssistant from './components/AIAssistant'

const sections = [
  { id: 'home', label: 'Home', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: Code },
  { id: 'skills', label: 'Skills', icon: Terminal },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'contact', label: 'Contact', icon: Mail },
]

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.15, 0.35, 0.55],
      }
    )

    sections.forEach((section) => {
      const el = document.getElementById(section.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActiveSection(sectionId)
  }

  return (
    <div className="relative flex h-screen overflow-hidden bg-terminal-bg">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-[-8rem] h-72 w-72 rounded-full bg-terminal-accent/10 blur-3xl" />
        <div className="absolute top-24 right-[-6rem] h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute bottom-[-5rem] left-1/3 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
      </div>

      <Sidebar
        sections={sections}
        activeSection={activeSection}
        onSectionChange={scrollToSection}
      />

      <main className="relative z-10 min-h-0 flex-1 overflow-y-auto lg:ml-64">
        <div className="space-y-8 px-3 py-4 pt-20 sm:space-y-10 sm:px-6 sm:py-6 lg:space-y-12 lg:px-8 lg:py-8 lg:pt-8">
          <section id="home" className="scroll-mt-24 lg:scroll-mt-8">
            <Home onNavigate={scrollToSection} />
          </section>
          <section id="experience" className="scroll-mt-24 lg:scroll-mt-8">
            <Experience />
          </section>
          <section id="projects" className="scroll-mt-24 lg:scroll-mt-8">
            <Projects />
          </section>
          <section id="skills" className="scroll-mt-24 lg:scroll-mt-8">
            <Skills />
          </section>
          <section id="education" className="scroll-mt-24 lg:scroll-mt-8">
            <Education />
          </section>
          <section id="contact" className="scroll-mt-24 lg:scroll-mt-8">
            <Contact />
          </section>
        </div>
      </main>

      <AIAssistant />
    </div>
  )
}
