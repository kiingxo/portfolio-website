'use client'

import { motion } from 'framer-motion'
import {
  Server,
  Brain,
  Bot,
  Activity,
  Shield,
  Building2,
  Landmark,
  Smartphone,
  HeartPulse,
  Github,
} from 'lucide-react'

export default function Projects() {
  const projects = [
    {
      title: 'CivisHealth',
      company: 'FPG Technologies',
      metric: '20+ hospitals · ~15 microservices · 99.9% uptime',
      description:
        'FPG’s multi-tenant hospital platform. Led AI, much of the backend, and the Flutter patient app; led a team of ~6 engineers within a 20+ eng team. HMIS, lab, pharmacy, radiology, and patient blood management.',
      features: [
        'In-house medical AI for tumor detection and X-ray, CT, and MRI analysis (LoRA/QLoRA + Google MedGemma)',
        'Served into clinical workflows through compliant, interoperable APIs for sensitive patient data',
        'On-call for live hospital deployments with Docker/CI for multi-site releases',
      ],
      technologies: ['Microservices', 'Flutter', 'Medical AI', 'LoRA/QLoRA', 'MedGemma', 'Docker', 'CI/CD'],
      icon: Building2,
      color: 'text-emerald-400',
    },
    {
      title: 'UBA Host-to-Host',
      company: 'FPG Technologies · United Bank for Africa',
      metric: 'Hundreds of millions in transaction volume',
      description:
        'FPG’s payment file platform serving UBA: corporate payment instructions from customer systems into core banking and Nigeria’s NIP instant payment network.',
      features: [
        'Java/Spring Boot services for corporate-to-bank payment file flows',
        'Rewrite underway as one Java 21, Spring Boot and PostgreSQL service',
        'Angular admin portal for operations',
      ],
      technologies: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Angular', 'NIP'],
      icon: Landmark,
      color: 'text-amber-400',
    },
    {
      title: 'Flexware Connect',
      company: 'FPG Technologies',
      metric: 'FPG’s own host-to-host bank payments platform',
      description:
        'Onboarding, RBAC, maker/checker, SFTP/API-key credentials, PGP-encrypted file processing, workflows and reporting for banks and corporates.',
      features: [
        'Supports SWIFT MT101/MT103, ISO 20022 pain.001, and CSV/Excel',
        'Angular portals for bank staff and corporate customers',
        'Java/Spring Boot services for secure file-based payment orchestration',
      ],
      technologies: ['Java', 'Spring Boot', 'SWIFT', 'ISO 20022', 'SFTP', 'PGP', 'Angular', 'RBAC'],
      icon: Server,
      color: 'text-blue-400',
    },
    {
      title: 'UBA World Mobile Banking',
      company: 'FPG Technologies · UBA',
      metric: '10M+ Google Play downloads',
      description:
        'Consumer banking app — backend services, Flutter features, and production deployments.',
      features: [
        'Built backend services and Flutter client features',
        'Ran production deployments for the live consumer banking app',
      ],
      technologies: ['Flutter', 'Backend services', 'Production ops'],
      icon: Smartphone,
      color: 'text-cyan-400',
    },
    {
      title: 'Leverage',
      company: 'Blueprint Labs',
      metric: '12 agents · 300+ active users · continuous production',
      description:
        'Multi-agent AI trading system for gold and the NASDAQ 100 with orchestration, scheduler, Go backend, Chrome extension and alerting.',
      features: [
        '12 agents debate each call in latency tiers; The Flow streams reasoning in real time',
        'Deterministic TP/SL and execution checks — critical math is never LLM output',
        'Playbook Memory in SQLite; step-level logging and regression tests after production fixes',
      ],
      technologies: ['Go', 'Multi-agent', 'Chrome extension', 'SQLite', 'Playbook Memory'],
      icon: Activity,
      color: 'text-green-400',
    },
    {
      title: 'Computer Vision & Visualization',
      company: 'Blueprint Labs',
      metric: 'Image detection · visualization · model training',
      description:
        'Image detection models and data visualization pipelines alongside LoRA/QLoRA fine-tuning and reinforcement learning for applied research and product work.',
      features: [
        'Built image detection models for applied research and products',
        'Data visualization pipelines supporting model iteration',
        'LoRA/QLoRA fine-tuning and reinforcement learning in the loop',
      ],
      technologies: ['Computer vision', 'LoRA/QLoRA', 'RL', 'Data visualization'],
      icon: Brain,
      color: 'text-violet-400',
    },
    {
      title: 'Apex AI',
      company: 'Blueprint Labs',
      metric: 'Open beta · real-time Solana intelligence',
      description:
        'Real-time on-chain Solana intelligence system with concurrent Go ingestion, scoring, guardrails and Telegram alerts.',
      features: [
        'Concurrent Go services ingesting multiple on-chain and market-data sources',
        'Deduplication, event processing and source fallback for continuous coverage',
        'Activity monitoring, scoring, guardrails and reputation signals',
      ],
      technologies: ['Go', 'Solana', 'Concurrent ingestion', 'Telegram'],
      icon: Bot,
      color: 'text-sky-400',
    },
    {
      title: 'ACRA',
      company: 'Blueprint Labs',
      metric: 'Auditable clinical reasoning agents',
      description:
        'Clinical reasoning agents grounded in PubMed and NICE sources for auditable LLM decision support.',
      features: [
        'Grounded in PubMed and NICE source material',
        'Built for auditable clinical reasoning trajectories',
      ],
      technologies: ['LLM agents', 'PubMed', 'NICE', 'RAG'],
      icon: HeartPulse,
      color: 'text-rose-400',
    },
    {
      title: 'RIFT',
      company: 'Blueprint Labs',
      metric: 'AI security tooling',
      description: 'AI security tooling built alongside Blueprint Labs product and research work.',
      features: ['Security-focused tooling for AI systems and workflows'],
      technologies: ['AI security'],
      icon: Shield,
      color: 'text-orange-400',
    },
    {
      title: 'Frontier Model Evaluation & Agentic Review',
      company: 'Mercor',
      metric: 'Oct 2026 – Present · high-volume real-world repo tasks',
      description:
        'Coding tasks, rubrics, pairwise ranking, and multi-step agent trajectory review for frontier models.',
      features: [
        'Tasks and rubrics from real-world repositories at high volume',
        'Pairwise comparison and ranking of frontier model outputs',
        'Review of multi-step agent coding trajectories and tool use',
      ],
      technologies: ['LLM evaluation', 'Rubrics', 'Agent trajectories'],
      icon: Brain,
      color: 'text-fuchsia-400',
    },
    {
      title: 'Tranquil Life',
      company: 'Tranquil Life · Contract',
      metric: 'Jan 2024 – Mar 2024',
      description:
        'Secure mental health platform with scheduling, billing, and in-app voice/video calls.',
      features: [
        'Secure client-server architecture with real-time communication and transactional integrity',
        'Appointment scheduling, billing, and in-app voice/video calls',
        'API contracts designed for concurrent load',
      ],
      technologies: ['Client-server', 'Scheduling', 'Billing', 'Voice/Video'],
      icon: HeartPulse,
      color: 'text-pink-400',
    },
    {
      title: 'slash-ai',
      company: 'Open Source',
      metric: 'github.com/kiingxo/slash-ai',
      description:
        'Open-source Flutter workspace for AI-assisted GitHub changes, PR review, project summaries and live VPS monitoring.',
      features: [
        'AI-assisted GitHub changes and PR review',
        'Project summaries and live VPS monitoring in one Flutter workspace',
      ],
      technologies: ['Flutter', 'GitHub', 'AI tooling', 'VPS monitoring'],
      icon: Github,
      color: 'text-terminal-accent',
      link: 'https://github.com/kiingxo/slash-ai',
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto px-4 sm:px-6"
    >
      <div className="terminal-window">
        <div className="terminal-header">
          <div className="terminal-dot bg-terminal-error"></div>
          <div className="terminal-dot bg-terminal-warning"></div>
          <div className="terminal-dot bg-terminal-accent"></div>
          <span className="text-terminal-text text-xs sm:text-sm ml-2">
            soyombo@portfolio:~$ ls projects/
          </span>
        </div>

        <div className="terminal-content p-4 sm:p-6">
          <div className="command-line mb-3 sm:mb-4">
            <span className="text-terminal-accent">$</span> ./showcase_projects.sh --sort=impact
          </div>
          <p className="text-terminal-secondary text-xs sm:text-sm mb-4 sm:mb-6">
            Ordered strongest / highest-impact first. Each entry includes company and verified
            scale — FPG Technologies builds its own product platforms (not agency work).
          </p>

          <div className="mb-6 sm:mb-8 surface-panel p-4 sm:p-5">
            <div className="command-line mb-3">
              <span className="text-terminal-accent">$</span> ./project_stats.sh
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4 text-center">
              <div>
                <div className="text-xl sm:text-2xl font-bold text-terminal-accent">20+</div>
                <div className="text-terminal-secondary text-xs sm:text-sm">Hospitals</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-terminal-accent">10M+</div>
                <div className="text-terminal-secondary text-xs sm:text-sm">App downloads</div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold text-terminal-accent leading-tight">
                  100s of M
                </div>
                <div className="text-terminal-secondary text-xs sm:text-sm">Txn volume</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-terminal-accent">300+</div>
                <div className="text-terminal-secondary text-xs sm:text-sm">Leverage users</div>
              </div>
              <div className="col-span-2 md:col-span-1">
                <div className="text-xl sm:text-2xl font-bold text-terminal-accent">12</div>
                <div className="text-terminal-secondary text-xs sm:text-sm">Trading agents</div>
              </div>
            </div>
            <p className="mt-3 text-[11px] text-terminal-secondary">
              UBA Host-to-Host handles hundreds of millions in transaction volume.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {projects.map((project, index) => {
              const Icon = project.icon
              return (
                <motion.div
                  key={project.title}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: Math.min(index * 0.05, 0.4) }}
                  className="project-card group"
                >
                  <div className="flex items-start justify-between mb-3 sm:mb-4 gap-3">
                    <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
                      <Icon className={`${project.color} w-5 h-5 sm:w-6 sm:h-6 shrink-0`} />
                      <h3 className="text-lg sm:text-xl font-semibold text-terminal-accent truncate">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <div className="mb-3 sm:mb-4">
                    <p className="text-terminal-secondary text-xs sm:text-sm mb-1">
                      <span className="text-terminal-accent">Company:</span> {project.company}
                    </p>
                    <p className="text-terminal-accent/90 text-xs sm:text-sm font-medium mb-2">
                      {project.metric}
                    </p>
                    <p className="text-terminal-text text-xs sm:text-sm leading-relaxed">
                      {project.description}
                    </p>
                    {'link' in project && project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-2 text-xs sm:text-sm text-terminal-accent hover:underline"
                      >
                        {project.link.replace('https://', '')}
                      </a>
                    ) : null}
                  </div>

                  <div className="mb-3 sm:mb-4">
                    <div className="command-line mb-2 sm:mb-3">
                      <span className="text-terminal-accent">$</span> cat features.txt
                    </div>
                    <div className="surface-panel p-4 sm:p-5">
                      <ul className="space-y-1">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="text-terminal-text text-xs sm:text-sm flex items-start"
                          >
                            <span className="text-terminal-accent mr-2 mt-1">•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <div className="command-line mb-2 sm:mb-3">
                      <span className="text-terminal-accent">$</span> ls tech_stack/
                    </div>
                    <div className="flex flex-wrap">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="skill-tag text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
