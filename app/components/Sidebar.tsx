'use client'

import { ArrowDownToLine, ArrowUpRight } from 'lucide-react'
import { ThinkingOrb } from 'thinking-orbs'
import { SECTIONS, SITE, type SectionId } from '../lib/site'

interface SidebarProps {
  active: SectionId
  onAsk: () => void
}

export default function Sidebar({ active, onAsk }: SidebarProps) {
  return (
    <aside className="sticky top-0 hidden h-screen w-[280px] shrink-0 flex-col justify-between border-r border-line px-9 pb-12 pt-24 lg:flex">
      <div>
        <a href="#home" className="block">
          <span className="block text-[17px] font-semibold tracking-tight">{SITE.name}</span>
          <span className="eyebrow mt-1.5 block">Web · Backend · Mobile · AI</span>
        </a>

        <nav aria-label="Sections" className="mt-14 flex flex-col">
          {SECTIONS.map((section) => {
            const isActive = active === section.id
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`group flex items-center gap-3 py-2 text-[15px] transition-colors ${
                  isActive ? 'font-semibold text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`block transition-all duration-200 ${
                    isActive
                      ? 'h-0.5 w-5 bg-accent'
                      : 'h-px w-2 bg-muted/60 group-hover:w-4 group-hover:bg-ink'
                  }`}
                />
                {section.label}
              </a>
            )
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-6">
        <button
          type="button"
          onClick={onAsk}
          aria-label="Ask KORE, the portfolio assistant"
          className="flex h-11 items-center gap-2.5 whitespace-nowrap rounded-md border border-line px-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
        >
          <ThinkingOrb state="listening" size={20} aria-hidden />
          <span>Ask KORE</span>
          <span className="ml-auto font-mono text-[11px] font-normal text-muted">AI</span>
        </button>

        <ul className="flex flex-col gap-2.5 font-mono text-xs text-muted">
          <li>
            <a
              href={SITE.cv}
              download={SITE.cvFilename}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              Download CV
              <ArrowDownToLine size={13} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              GitHub
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              LinkedIn
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-accent">
              {SITE.email}
            </a>
          </li>
        </ul>
      </div>
    </aside>
  )
}
