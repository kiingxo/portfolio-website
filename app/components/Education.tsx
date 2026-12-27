'use client'

import { motion } from 'framer-motion'
import { GraduationCap, BookOpen } from 'lucide-react'

export default function Education() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-5xl mx-auto px-4 sm:px-6"
    >
      <div className="terminal-window">
        <div className="terminal-header">
          <div className="terminal-dot bg-terminal-error"></div>
          <div className="terminal-dot bg-terminal-warning"></div>
          <div className="terminal-dot bg-terminal-accent"></div>
          <span className="text-terminal-text text-xs sm:text-sm ml-2">
            soyombo@portfolio:~$ cat education.json
          </span>
        </div>

        <div className="terminal-content p-4 sm:p-6">
          <div className="command-line mb-4 sm:mb-6">
            <span className="text-terminal-accent">$</span> ./education.sh
          </div>

          <div className="space-y-5 sm:space-y-6">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="surface-panel p-4 sm:p-6"
            >
              <div className="flex items-start gap-3 mb-3">
                <GraduationCap className="text-terminal-accent w-5 h-5 sm:w-6 sm:h-6 mt-0.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-3">
                    <h3 className="text-lg sm:text-xl font-semibold text-terminal-accent">
                      MSc Artificial Intelligence
                    </h3>
                    <span className="text-terminal-secondary text-xs sm:text-sm shrink-0">
                      Jan 2026 – May 2027 (expected)
                    </span>
                  </div>
                  <p className="text-terminal-text text-sm sm:text-base mt-1">
                    University of Salford
                  </p>
                </div>
              </div>

              <div className="command-line mb-2 sm:mb-3">
                <span className="text-terminal-accent">$</span> ls modules/
              </div>
              <div className="flex flex-wrap mb-4">
                {[
                  'Machine Learning',
                  'NLP',
                  'Big Data and Distributed Processing',
                  'Applied Python for AI',
                ].map((mod) => (
                  <span key={mod} className="skill-tag text-xs">
                    {mod}
                  </span>
                ))}
              </div>

              <div className="surface-panel p-3 sm:p-4 space-y-3">
                <div className="flex items-start gap-2">
                  <BookOpen className="text-cyan-400 w-4 h-4 mt-0.5 shrink-0" />
                  <p className="text-terminal-text text-xs sm:text-sm">
                    Applied directly across CivisHealth&apos;s tumor and X-ray models, FPG&apos;s
                    distributed backend systems, and Blueprint Labs&apos; image detection and agent
                    work.
                  </p>
                </div>
                <p className="text-terminal-secondary text-xs sm:text-sm">
                  <span className="text-terminal-accent">Research proposal:</span> auditable clinical
                  LLM agents grounded in PubMed and NICE sources.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="surface-panel p-4 sm:p-6"
            >
              <div className="flex items-start gap-3">
                <GraduationCap className="text-terminal-accent w-5 h-5 sm:w-6 sm:h-6 mt-0.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-3">
                    <h3 className="text-lg sm:text-xl font-semibold text-terminal-accent">
                      BSc Computer Science
                    </h3>
                    <span className="text-terminal-secondary text-xs sm:text-sm shrink-0">
                      Sep 2018 – Nov 2022
                    </span>
                  </div>
                  <p className="text-terminal-text text-sm sm:text-base mt-1">Bowen University</p>
                  <p className="text-terminal-secondary text-xs sm:text-sm mt-2">
                    Vice President, Mobile Software Engineering Club.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
