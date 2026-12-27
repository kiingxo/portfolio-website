'use client'

import { motion } from 'framer-motion'
import { Briefcase, Code2, Home, LayoutGrid, Mail, type LucideIcon } from 'lucide-react'
import { ThinkingOrb } from 'thinking-orbs'
import type { SectionId } from '../lib/site'

type Tab = {
  id: SectionId
  label: string
  icon: LucideIcon
  /** Sections that keep this tab lit while they are on screen. */
  covers: SectionId[]
}

const TABS: Tab[] = [
  { id: 'home', label: 'Home', icon: Home, covers: ['home'] },
  { id: 'experience', label: 'Work', icon: Briefcase, covers: ['experience'] },
  { id: 'projects', label: 'Projects', icon: LayoutGrid, covers: ['projects'] },
  { id: 'skills', label: 'Skills', icon: Code2, covers: ['skills', 'education'] },
  { id: 'contact', label: 'Contact', icon: Mail, covers: ['contact'] },
]

interface MobileNavProps {
  active: SectionId
  onAsk: () => void
}

export default function MobileNav({ active, onAsk }: MobileNavProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-bg via-bg/80 to-transparent px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-8 lg:hidden">
      <div className="pointer-events-auto mx-auto flex max-w-md items-center gap-2">
        <nav
          aria-label="Sections"
          className="grid h-[60px] min-w-0 flex-1 grid-cols-5 rounded-[22px] border border-line bg-surface/95 p-1.5 shadow-[0_10px_30px_rgb(0_0_0/0.18)] backdrop-blur-xl"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon
            const isActive = tab.covers.includes(active)
            return (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 rounded-2xl text-[10.5px] font-medium transition-colors ${
                  isActive ? 'text-ink' : 'text-muted'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-tab"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-2xl bg-ink/[0.08]"
                    transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                  />
                )}
                <Icon size={20} strokeWidth={1.8} aria-hidden="true" className="relative" />
                <span className="relative">{tab.label}</span>
              </a>
            )
          })}
        </nav>

        <button
          type="button"
          onClick={onAsk}
          aria-label="Ask KORE, the portfolio assistant"
          className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full border border-line bg-surface/95 shadow-[0_10px_30px_rgb(0_0_0/0.18)] backdrop-blur-xl transition-colors active:bg-surface"
        >
          <ThinkingOrb state="listening" size={20} aria-hidden />
        </button>
      </div>
    </div>
  )
}
