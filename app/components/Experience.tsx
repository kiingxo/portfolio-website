'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Building } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      title: 'Software Engineer',
      company: 'FPG Technologies (Innovators Hub)',
      location: 'Remote',
      period: 'Jan 2023 – Present',
      description:
        'Product company building its own healthtech, fintech and AI platforms, including CivisHealth, Flexware Connect and UBA Host-to-Host; engineering team of about 50.',
      achievements: [
        'CivisHealth (20+ hospitals): led AI parts, much of the backend and the Flutter patient app of this multi-tenant platform; led a team of about 6 engineers (within a 20+ engineering team); ~15 microservices behind HMIS, laboratory, pharmacy, radiology and patient blood management.',
        'Medical imaging AI (CivisHealth): built and led in-house models for tumor detection and X-ray, CT and MRI analysis with LoRA/QLoRA fine-tuning and Google MedGemma integration; served into clinical workflows through compliant APIs.',
        'Flexware Connect — FPG’s own host-to-host payments platform: Java/Spring Boot services for onboarding, RBAC, maker/checker, SFTP and API-key credentials, PGP-encrypted file processing; SWIFT MT101/MT103, ISO 20022 pain.001 and CSV/Excel; Angular portals for bank staff and corporates.',
        'UBA Host-to-Host — FPG’s payment file platform serving United Bank for Africa, handling hundreds of millions in transaction volume: Java/Spring Boot services from corporate systems to core banking and Nigeria’s NIP instant payment network; rewriting as one Java 21 / Spring Boot / PostgreSQL service with Angular admin.',
        'UBA World mobile banking (10M+ Google Play downloads): built backend services and Flutter features, and ran production deployments.',
        'Reliability & DevOps: on-call for live hospital deployments at 99.9% uptime; Docker images and CI/CD for repeatable multi-site releases.',
      ],
    },
    {
      title: 'AI Model Training Contractor (Software Engineering)',
      company: 'Mercor',
      location: 'Part-time',
      period: 'Oct 2026 – Present',
      description: 'Frontier model evaluation and agentic review on real-world software engineering tasks.',
      achievements: [
        'Task & evaluation design: write coding tasks, prompts, reference solutions and rubrics from real-world repositories across a large volume of tasks.',
        'Evaluation & ranking: run, test and debug model-generated code, grade against rubrics, and do pairwise comparison/ranking of frontier model outputs.',
        'Agentic review: review multi-step agent coding trajectories and tool use; correct engineering reasoning and write ideal responses and feedback.',
      ],
    },
    {
      title: 'Founding Engineer',
      company: 'Blueprint Labs (AI research lab)',
      location: 'Part-time',
      period: 'May 2025 – Nov 2026',
      description:
        'Founding Engineer at an AI research lab that does applied research and builds products on it.',
      achievements: [
        'Leverage (300+ active users, running continuously in production): designed, built and ran a 12-agent AI trading system for gold and the NASDAQ 100 — orchestration, scheduler, Go backend, Chrome extension and alerting.',
        'Debugging & testing: step-level logs of raw agent output and every server override exposed production bugs in Leverage; fixed them and added regression tests.',
        'Agent architecture: pair LLM reasoning with deterministic code so models never perform critical calculations; persistent memory, retrieval, and evaluation that scores retrieval quality separately from model behaviour.',
        'Apex AI: shipped a real-time on-chain intelligence system (open beta); built ACRA (auditable clinical reasoning agents grounded in PubMed and NICE) and RIFT (AI security tooling).',
        'Computer vision, visualization & model training: image detection models and data visualization pipelines alongside LoRA/QLoRA fine-tuning and reinforcement learning.',
      ],
    },
    {
      title: 'Software Engineer (Contract)',
      company: 'Tranquil Life',
      location: 'Remote',
      period: 'Jan 2024 – Mar 2024',
      description:
        'Secure mental health platform with scheduling, billing, and in-app voice/video calls.',
      achievements: [
        'Designed and built the secure client-server architecture with real-time communication, transactional integrity and regulatory compliance requirements.',
        'Delivered appointment scheduling, billing and in-app voice/video calls, and defined API contracts for concurrent load.',
      ],
    },
  ]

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
            soyombo@portfolio:~$ cat experience.json
          </span>
        </div>

        <div className="terminal-content p-4 sm:p-6">
          <div className="command-line mb-4 sm:mb-6">
            <span className="text-terminal-accent">$</span> ./experience_timeline.sh
          </div>

          <div className="space-y-6 sm:space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company + exp.period}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.08 }}
                className="experience-item"
              >
                <div className="flex flex-col mb-3">
                  <h3 className="text-lg sm:text-xl font-semibold text-terminal-accent mb-1">
                    {exp.title}
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-terminal-secondary text-xs sm:text-sm mb-2 space-y-1 sm:space-y-0">
                    <div className="flex items-center space-x-1">
                      <Building size={12} className="sm:w-3.5 sm:h-3.5" />
                      <span>{exp.company}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin size={12} className="sm:w-3.5 sm:h-3.5" />
                      <span>{exp.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={12} className="sm:w-3.5 sm:h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                  <p className="text-terminal-text text-xs sm:text-sm italic mb-3">
                    {exp.description}
                  </p>
                </div>

                <div className="surface-panel p-4 sm:p-5">
                  <div className="command-line mb-3">
                    <span className="text-terminal-accent">$</span> ls achievements_{index + 1}/
                  </div>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement) => (
                      <li
                        key={achievement}
                        className="text-terminal-text text-xs sm:text-sm flex items-start"
                      >
                        <span className="text-terminal-accent mr-2 mt-1">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
