'use client'

import { useEffect, useState } from 'react'
import { SECTIONS, type SectionId } from './lib/site'
import Sidebar from './components/Sidebar'
import MobileNav from './components/MobileNav'
import Home from './components/Home'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import AIAssistant from './components/AIAssistant'

export default function Portfolio() {
  const [active, setActive] = useState<SectionId>('home')
  const [assistantOpen, setAssistantOpen] = useState(false)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const marker = window.innerHeight * 0.35
      let current: SectionId = SECTIONS[0].id
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id)
        if (el && el.getBoundingClientRect().top <= marker) current = section.id
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      setActive(atBottom ? SECTIONS[SECTIONS.length - 1].id : current)
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div className="mx-auto flex max-w-[1180px]">
        <Sidebar active={active} onAsk={() => setAssistantOpen(true)} />

        <main className="min-w-0 flex-1 px-5 pb-36 pt-14 sm:px-10 sm:pt-20 lg:px-16 lg:pb-24 lg:pt-24">
          <div className="flex max-w-[760px] flex-col gap-20 lg:gap-28">
            <section id="home">
              <Home />
            </section>
            <section id="experience" className="scroll-mt-10 lg:scroll-mt-16">
              <Experience />
            </section>
            <section id="projects" className="scroll-mt-10 lg:scroll-mt-16">
              <Projects />
            </section>
            <section id="skills" className="scroll-mt-10 lg:scroll-mt-16">
              <Skills />
            </section>
            <section id="education" className="scroll-mt-10 lg:scroll-mt-16">
              <Education />
            </section>
            <section id="contact" className="scroll-mt-10 lg:scroll-mt-16">
              <Contact />
            </section>
          </div>
        </main>
      </div>

      <MobileNav active={active} onAsk={() => setAssistantOpen(true)} />
      <AIAssistant open={assistantOpen} onOpenChange={setAssistantOpen} />
    </>
  )
}
