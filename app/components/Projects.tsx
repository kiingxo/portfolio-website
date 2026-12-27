'use client'

import { useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'

type Project = {
  title: string
  company: string
  metric: string
  description: string
  features: string[]
  technologies: string[]
  link?: string
}

const projects: Project[] = [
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
    technologies: [
      'Microservices',
      'Flutter',
      'Medical AI',
      'LoRA/QLoRA',
      'MedGemma',
      'Docker',
      'CI/CD',
    ],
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
  },
  {
    title: 'RIFT',
    company: 'Blueprint Labs',
    metric: 'AI security tooling',
    description: 'AI security tooling built alongside Blueprint Labs product and research work.',
    features: ['Security-focused tooling for AI systems and workflows'],
    technologies: ['AI security'],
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
    link: 'https://github.com/kiingxo/slash-ai',
  },
]

/** The list opens on the strongest work; the rest is one tap away. */
const INITIAL_COUNT = 6

function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="border-b border-line py-6">
      <div className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-lg font-semibold leading-snug tracking-tight">{project.title}</h3>
        <p className="meta shrink-0 sm:text-right">{project.company}</p>
      </div>

      {project.link ? (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1.5 inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
        >
          {project.metric}
          <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      ) : (
        <p className="mt-1.5 font-mono text-xs leading-relaxed text-accent">{project.metric}</p>
      )}

      <p className="mt-2.5 text-[15px] leading-relaxed text-ink/90">{project.description}</p>

      <details className="group mt-2">
        <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 py-1.5 font-mono text-xs text-muted transition-colors hover:text-ink">
          <Plus
            size={13}
            aria-hidden="true"
            className="transition-transform duration-200 group-open:rotate-45"
          />
          Details
        </summary>
        <div className="mt-2 flex flex-col gap-3 border-l border-line pl-4">
          <ul className="flex flex-col gap-1.5 text-[15px] leading-relaxed text-muted">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <p className="font-mono text-xs leading-relaxed text-ink/80">
            {project.technologies.join(' · ')}
          </p>
        </div>
      </details>
    </li>
  )
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? projects : projects.slice(0, INITIAL_COUNT)
  const hidden = projects.length - INITIAL_COUNT

  return (
    <div>
      <h2 className="section-title">Projects</h2>
      <ul>
        {visible.map((project) => (
          <ProjectRow key={project.title} project={project} />
        ))}
      </ul>
      {hidden > 0 && (
        <button
          type="button"
          onClick={() => setShowAll((value) => !value)}
          aria-expanded={showAll}
          className="btn btn-secondary mt-6 h-11 w-full text-sm sm:w-auto"
        >
          {showAll ? 'Show fewer projects' : `Show ${hidden} more projects`}
        </button>
      )}
    </div>
  )
}
