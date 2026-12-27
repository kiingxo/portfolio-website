'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, Download, Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'

interface Section {
  id: string
  label: string
  icon: any
}

interface SidebarProps {
  sections: Section[]
  activeSection: string
  onSectionChange: (section: string) => void
}

const CV_PDF_PATH = '/Israel_Soyombo_CV.pdf'

export default function Sidebar({ sections, activeSection, onSectionChange }: SidebarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMobileMenuOpen])

  const handleSectionChange = (section: string) => {
    onSectionChange(section)
    setIsMobileMenuOpen(false)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <div className="lg:hidden fixed top-4 left-4 right-4 z-[60] flex items-center justify-between gap-3">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="bg-terminal-surface/90 border border-white/10 rounded-xl p-2.5 text-terminal-text shadow-lg shadow-black/30 backdrop-blur-xl hover:text-terminal-accent transition-colors"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <a
          href={CV_PDF_PATH}
          download="Israel_Soyombo_CV.pdf"
          className="inline-flex items-center gap-2 rounded-xl border border-terminal-accent/40 bg-terminal-accent/10 px-3 py-2 text-xs font-medium text-terminal-accent shadow-lg shadow-black/30 backdrop-blur-xl hover:bg-terminal-accent/20 transition-colors"
        >
          <Download size={14} />
          Download CV
        </a>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-[50]"
            onClick={closeMobileMenu}
          />
        )}
      </AnimatePresence>

      <aside
        className={`fixed lg:relative w-64 bg-terminal-surface border-r border-terminal-border p-4 h-full z-[55] ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } transition-transform duration-300 ease-in-out shadow-2xl shadow-black/30 lg:shadow-none`}
      >
        <div className="terminal-header mb-6 rounded-xl border border-white/10">
          <div className="terminal-dot bg-terminal-error"></div>
          <div className="terminal-dot bg-terminal-warning"></div>
          <div className="terminal-dot bg-terminal-accent"></div>
          <span className="text-terminal-text text-xs sm:text-sm ml-2">portfolio@soyombo:~</span>
        </div>

        <div className="mb-5">
          <a
            href={CV_PDF_PATH}
            download="Israel_Soyombo_CV.pdf"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-terminal-accent/40 bg-terminal-accent/10 px-4 py-3 text-sm font-medium text-terminal-accent hover:bg-terminal-accent/20 transition-colors"
          >
            <Download size={16} />
            Download CV (PDF)
          </a>
          <p className="mt-2 text-[11px] text-terminal-secondary leading-relaxed">
            Scroll the page or jump to a section — everything is visible without typing commands.
          </p>
        </div>

        <nav className="space-y-2 pb-20">
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <motion.button
                key={section.id}
                onClick={() => handleSectionChange(section.id)}
                className={`sidebar-link w-full flex items-center justify-between ${
                  activeSection === section.id ? 'active' : ''
                }`}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="flex items-center space-x-3">
                  <Icon size={16} />
                  <span className="text-sm">{section.label}</span>
                </div>
                {activeSection === section.id && <ChevronRight size={16} />}
              </motion.button>
            )
          })}
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="surface-panel px-3 py-2 text-terminal-secondary text-xs">
            <div className="flex justify-between">
              <span>Status: Online</span>
              <span>Senior SWE</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
