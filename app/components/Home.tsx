'use client'

import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Download,
  ExternalLink,
} from 'lucide-react'
import GitHubContributions from './GitHubContributions'

const CV_PDF_PATH = '/Israel_Soyombo_CV.pdf'

const impactStats = [
  { value: '5 yrs', label: 'Software engineering' },
  { value: '20+', label: 'Hospitals on CivisHealth' },
  { value: '10M+', label: 'UBA World downloads' },
  { value: '300+', label: 'Leverage active users' },
]

interface HomeProps {
  onNavigate?: (sectionId: string) => void
}

export default function Home({ onNavigate }: HomeProps) {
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
            soyombo@portfolio:~$ whoami
          </span>
        </div>

        <div className="terminal-content p-4 sm:p-6 lg:p-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="mb-6 sm:mb-8"
          >
            <div className="surface-panel p-4 sm:p-5 lg:p-6">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-terminal-text tracking-tight leading-none">
                      ISRAEL SOYOMBO
                    </h1>
                    <p className="mt-3 text-base sm:text-lg font-semibold text-terminal-accent">
                      Senior Software Engineer | Backend, Web, Mobile &amp; Applied AI
                    </p>
                    <p className="mt-2 text-sm sm:text-base text-terminal-secondary">
                      5 years of software engineering — product platforms in healthtech, fintech, and production AI.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 shrink-0">
                    <a
                      href={CV_PDF_PATH}
                      download="Israel_Soyombo_CV.pdf"
                      className="inline-flex items-center gap-2 rounded-xl border border-terminal-accent/50 bg-terminal-accent/15 px-4 py-2.5 text-sm font-medium text-terminal-accent hover:bg-terminal-accent/25 transition-colors"
                    >
                      <Download size={16} />
                      Download CV (PDF)
                    </a>
                    <a
                      href={CV_PDF_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-terminal-text hover:border-terminal-accent/40 hover:text-terminal-accent transition-colors"
                    >
                      <ExternalLink size={16} />
                      View CV
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-terminal-secondary">
                  <a href="mailto:israelsoyombo@gmail.com" className="contact-item">
                    <Mail size={14} className="sm:w-4 sm:h-4" />
                    <span className="break-all">israelsoyombo@gmail.com</span>
                  </a>
                  <a href="tel:+447827822553" className="contact-item">
                    <Phone size={14} className="sm:w-4 sm:h-4" />
                    <span>+44 7827 822553</span>
                  </a>
                  <div className="contact-item">
                    <MapPin size={14} className="sm:w-4 sm:h-4" />
                    <span>Manchester, UK</span>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href="https://www.linkedin.com/in/israel-soyombo-423041177"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-item"
                    >
                      <Linkedin size={14} className="sm:w-4 sm:h-4" />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href="https://github.com/kiingxo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-item"
                    >
                      <Github size={14} className="sm:w-4 sm:h-4" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mb-6 sm:mb-8"
          >
            <div className="command-line mb-3 sm:mb-4">
              <span className="text-terminal-accent">$</span> curl github.com/kiingxo/contributions
            </div>
            <GitHubContributions />
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-6 sm:mb-8"
          >
            <div className="command-line mb-3 sm:mb-4">
              <span className="text-terminal-accent">$</span> cat professional_summary.txt
            </div>
            <div className="surface-panel p-4 sm:p-5">
              <p className="text-terminal-text leading-relaxed text-sm sm:text-base">
                Software engineer, 5 years: led CivisHealth&apos;s AI, backend and mobile (20+ hospitals);
                banking app with 10M+ downloads; UBA Host-to-Host payments handling hundreds of millions.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-6 sm:mb-8"
          >
            <div className="command-line mb-3 sm:mb-4">
              <span className="text-terminal-accent">$</span> ls impact/
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {impactStats.map((stat) => (
                <div key={stat.label} className="surface-panel p-4 text-center">
                  <div className="text-xl sm:text-2xl font-bold text-terminal-accent">{stat.value}</div>
                  <div className="mt-1 text-terminal-secondary text-xs sm:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="surface-panel p-4">
                <h3 className="text-terminal-accent font-semibold text-sm mb-1">Hundreds of millions</h3>
                <p className="text-terminal-text text-xs sm:text-sm">
                  UBA Host-to-Host transaction volume (FPG Technologies · United Bank for Africa)
                </p>
              </div>
              <div className="surface-panel p-4">
                <h3 className="text-terminal-accent font-semibold text-sm mb-1">12-agent system</h3>
                <p className="text-terminal-text text-xs sm:text-sm">
                  Leverage AI trading for gold &amp; NASDAQ 100, running continuously in production
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-6 sm:mb-8"
          >
            <div className="command-line mb-3 sm:mb-4">
              <span className="text-terminal-accent">$</span> head -n 8 projects.md
            </div>
            <div className="surface-panel p-4 sm:p-5 space-y-3 text-xs sm:text-sm">
              <p className="text-terminal-text">
                <span className="text-terminal-accent font-semibold">CivisHealth</span>
                <span className="text-terminal-secondary"> · FPG Technologies</span>
                {' — '}20+ hospitals, ~15 microservices, led AI / backend / Flutter patient app, team of ~6, 99.9% uptime
              </p>
              <p className="text-terminal-text">
                <span className="text-terminal-accent font-semibold">UBA Host-to-Host</span>
                <span className="text-terminal-secondary"> · FPG · UBA</span>
                {' — '}hundreds of millions in volume; Java 21, Spring Boot, PostgreSQL, Angular, NIP
              </p>
              <p className="text-terminal-text">
                <span className="text-terminal-accent font-semibold">Flexware Connect</span>
                <span className="text-terminal-secondary"> · FPG Technologies</span>
                {' — '}FPG&apos;s host-to-host payments (SWIFT MT101/MT103, ISO 20022 pain.001, SFTP/PGP)
              </p>
              <p className="text-terminal-text">
                <span className="text-terminal-accent font-semibold">UBA World</span>
                <span className="text-terminal-secondary"> · FPG · UBA</span>
                {' — '}10M+ Google Play downloads; backend services, Flutter features, production deployments
              </p>
              <p className="text-terminal-text">
                <span className="text-terminal-accent font-semibold">Leverage</span>
                <span className="text-terminal-secondary"> · Blueprint Labs</span>
                {' — '}12-agent trading system, 300+ active users in production
              </p>
              <p className="text-terminal-text">
                <span className="text-terminal-accent font-semibold">Computer Vision &amp; Visualization</span>
                <span className="text-terminal-secondary"> · Blueprint Labs</span>
                {' — '}image detection, data visualization, LoRA/QLoRA, reinforcement learning
              </p>
              <p className="text-terminal-text">
                <span className="text-terminal-accent font-semibold">Apex AI · ACRA · RIFT</span>
                <span className="text-terminal-secondary"> · Blueprint Labs</span>
                {' — '}Solana intelligence (open beta), clinical reasoning agents, AI security tooling
              </p>
              <p className="text-terminal-text">
                <span className="text-terminal-accent font-semibold">Mercor · Tranquil Life · slash-ai</span>
                <span className="text-terminal-secondary"> · Eval / Contract / Open Source</span>
                {' — '}frontier model evaluation, mental health platform, Flutter GitHub workspace
              </p>
              <button
                type="button"
                onClick={() => onNavigate?.('projects')}
                className="text-terminal-accent hover:underline text-xs sm:text-sm"
              >
                → Full project details below
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="command-line mb-3 sm:mb-4">
              <span className="text-terminal-accent">$</span> cat education.txt
            </div>
            <div className="surface-panel p-4 sm:p-5 space-y-3 text-sm sm:text-base">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3">
                <span className="text-terminal-text font-medium">
                  MSc Artificial Intelligence · University of Salford
                </span>
                <span className="text-terminal-secondary text-xs sm:text-sm">
                  Jan 2026 – May 2027 (expected)
                </span>
              </div>
              <p className="text-terminal-secondary text-xs sm:text-sm">
                Modules: Machine Learning, NLP, Big Data and Distributed Processing, Applied Python for AI —
                applied across CivisHealth medical imaging, FPG distributed backends, and Blueprint Labs agent work.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3">
                <span className="text-terminal-text font-medium">
                  BSc Computer Science · Bowen University
                </span>
                <span className="text-terminal-secondary text-xs sm:text-sm">
                  Sep 2018 – Nov 2022
                </span>
              </div>
              <p className="text-terminal-secondary text-xs sm:text-sm">
                Vice President, Mobile Software Engineering Club.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
