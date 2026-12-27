'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'

type CategoryId = 'systems' | 'web' | 'mobile' | 'ai' | 'websites'

type ProjectLink = {
  label: string
  href: string
  /** App store listings lead the row under Mobile apps. */
  store?: boolean
}

/** How one project reads under a particular category. */
type Facet = {
  title?: string
  metric?: string
  description?: string
}

type Project = {
  title: string
  company: string
  metric?: string
  description: string
  features?: string[]
  technologies?: string[]
  links?: ProjectLink[]
  facets?: Partial<Record<CategoryId, Facet>>
}

const projects = {
  civishealth: {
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
    links: [{ label: 'civishealth.com', href: 'https://civishealth.com' }],
    facets: {
      mobile: {
        title: 'CivisHealth patient app',
        metric: 'Flutter · platform live in 20+ hospitals',
        description:
          'The patient app for FPG’s hospital platform, built in Flutter. Led it alongside the platform’s AI and backend work.',
      },
      ai: {
        title: 'CivisHealth medical AI',
        metric: 'Tumor detection · X-ray, CT and MRI analysis',
        description:
          'In-house medical AI for FPG’s hospital platform, fine-tuned with LoRA/QLoRA on Google MedGemma and served into clinical workflows through compliant APIs.',
      },
    },
  },
  ubaH2h: {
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
    facets: {
      web: {
        title: 'UBA Host-to-Host admin portal',
        description:
          'Angular admin portal for operations on FPG’s payment file platform serving UBA, which carries corporate payment instructions into core banking and Nigeria’s NIP network.',
      },
    },
  },
  flexware: {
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
    facets: {
      web: {
        title: 'Flexware Connect portals',
        description:
          'Angular portals for bank staff and corporate customers on FPG’s host-to-host payments platform: onboarding, maker/checker approvals, workflows and reporting.',
      },
    },
  },
  ubaMobile: {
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
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.uba.vericash',
        store: true,
      },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/ng/app/uba-mobile-banking/id1000669926',
        store: true,
      },
    ],
  },
  leverage: {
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
    links: [{ label: 'Product page', href: 'https://blueprintlabsai.tech/leverage' }],
    facets: {
      web: {
        description:
          'The web app for the Leverage trading system. The Flow streams each agent’s reasoning in real time while a call is debated.',
      },
    },
  },
  vision: {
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
  apex: {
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
    links: [{ label: 'Product page', href: 'https://blueprintlabsai.tech/apex' }],
  },
  acra: {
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
  rift: {
    title: 'RIFT',
    company: 'Blueprint Labs · Open source',
    metric: 'Web console · CLI · Docker',
    description:
      'Read-only security checker for websites and APIs you own. It reads what an application already returns and ties each finding to that response.',
    links: [
      { label: 'Product page', href: 'https://blueprintlabsai.tech/rift' },
      { label: 'GitHub', href: 'https://github.com/kiingxo/rift' },
    ],
  },
  mercor: {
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
  tranquil: {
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
  slash: {
    title: 'slash-ai',
    company: 'Open source',
    metric: 'Mobile-first engineering workspace',
    description:
      'Open-source Flutter workspace for AI-assisted GitHub changes, PR review, project summaries and live VPS monitoring.',
    features: [
      'AI-assisted GitHub changes and PR review',
      'Project summaries and live VPS monitoring in one Flutter workspace',
    ],
    technologies: ['Flutter', 'GitHub', 'AI tooling', 'VPS monitoring'],
    links: [
      { label: 'useslash.dev', href: 'https://useslash.dev' },
      { label: 'GitHub', href: 'https://github.com/kiingxo/slash-ai' },
    ],
  },
  konga: {
    title: 'Konga',
    company: 'Konga',
    description: 'Nigeria’s online marketplace for electronics, phones, fashion and more.',
    links: [
      { label: 'konga.com', href: 'https://www.konga.com' },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.konga.androida',
        store: true,
      },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/ng/app/konga/id880918394',
        store: true,
      },
    ],
    facets: {
      mobile: {
        title: 'Konga app',
        metric: '1M+ Google Play downloads',
        description: 'Konga’s shopping app for Android and iOS.',
      },
    },
  },
  kongapay: {
    title: 'KongaPay',
    company: 'Konga',
    description:
      'Payments site for businesses and individuals: payment gateway, transfers and bills.',
    links: [
      { label: 'kongapay.com', href: 'https://www.kongapay.com' },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.kongapay.android',
        store: true,
      },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/ng/app/kongapay/id1105457515',
        store: true,
      },
    ],
    facets: {
      mobile: {
        title: 'KongaPay app',
        metric: '100K+ Google Play downloads',
        description: 'Mobile wallet for transfers, bill payments and savings.',
      },
    },
  },
  blueprintSite: {
    title: 'Blueprint Labs',
    company: 'Blueprint Labs',
    description:
      'Designed and built the site for the AI research and systems lab, with a page for each product.',
    links: [{ label: 'blueprintlabsai.tech', href: 'https://blueprintlabsai.tech' }],
  },
  fpgSite: {
    title: 'FPG Technologies',
    company: 'FPG Technologies',
    description: 'Company site covering services, products and industries.',
    links: [{ label: 'fpgtechnologies.com', href: 'https://fpgtechnologies.com' }],
  },
} satisfies Record<string, Project>

type ProjectId = keyof typeof projects

/** Each category lists its work strongest first; a project can sit in several. */
const categories: { id: CategoryId; label: string; short: string; projects: ProjectId[] }[] = [
  {
    id: 'systems',
    label: 'Systems',
    short: 'Systems',
    projects: ['civishealth', 'ubaH2h', 'flexware', 'leverage', 'apex', 'tranquil', 'rift'],
  },
  {
    id: 'web',
    label: 'Web apps',
    short: 'Web apps',
    projects: ['civishealth', 'leverage', 'flexware', 'ubaH2h'],
  },
  {
    id: 'mobile',
    label: 'Mobile apps',
    short: 'Mobile',
    projects: ['ubaMobile', 'civishealth', 'konga', 'kongapay', 'slash', 'tranquil'],
  },
  {
    id: 'ai',
    label: 'AI',
    short: 'AI',
    projects: ['leverage', 'civishealth', 'acra', 'apex', 'vision', 'mercor', 'slash'],
  },
  {
    id: 'websites',
    label: 'Websites',
    short: 'Websites',
    projects: ['blueprintSite', 'konga', 'kongapay', 'fpgSite'],
  },
]

function ProjectRow({ project, category }: { project: Project; category: CategoryId }) {
  const facet = project.facets?.[category]
  const title = facet?.title ?? project.title
  const metric = facet?.metric ?? project.metric
  const description = facet?.description ?? project.description
  const features = project.features ?? []
  const technologies = project.technologies ?? []

  const links = [...(project.links ?? [])]
  if (category === 'mobile') {
    links.sort((a, b) => Number(Boolean(b.store)) - Number(Boolean(a.store)))
  }

  return (
    <li className="border-b border-line py-6">
      <div className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-lg font-semibold leading-snug tracking-tight">{title}</h3>
        <p className="meta shrink-0 sm:text-right">{project.company}</p>
      </div>

      {metric && <p className="mt-1.5 font-mono text-xs leading-relaxed text-accent">{metric}</p>}

      <p className="mt-2.5 text-[15px] leading-relaxed text-ink/90">{description}</p>

      {links.length > 0 && (
        <ul className="mt-3.5 flex flex-wrap gap-2">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex h-10 items-center gap-1.5 rounded-md border border-line bg-surface px-3 font-mono text-xs transition-colors hover:border-accent hover:text-accent sm:h-9"
              >
                {link.label}
                <ArrowUpRight
                  size={13}
                  aria-hidden="true"
                  className="text-accent transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      )}

      {(features.length > 0 || technologies.length > 0) && (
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
            {features.length > 0 && (
              <ul className="flex flex-col gap-1.5 text-[15px] leading-relaxed text-muted">
                {features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            )}
            {technologies.length > 0 && (
              <p className="font-mono text-xs leading-relaxed text-ink/80">
                {technologies.join(' · ')}
              </p>
            )}
          </div>
        </details>
      )}
    </li>
  )
}

export default function Projects() {
  const [active, setActive] = useState<CategoryId>('systems')
  /** The first list is server-rendered as-is; only later switches animate in. */
  const [switched, setSwitched] = useState(false)
  const tabRefs = useRef<Partial<Record<CategoryId, HTMLButtonElement | null>>>({})

  const current = categories.find((category) => category.id === active) ?? categories[0]

  const select = (id: CategoryId) => {
    if (id === active) return
    setSwitched(true)
    setActive(id)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = categories.length - 1
    let next: number | null = null
    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
    else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = last
    if (next === null) return
    event.preventDefault()
    const id = categories[next].id
    select(id)
    tabRefs.current[id]?.focus()
  }

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <h2 className="section-title">Projects</h2>

        <div
          role="tablist"
          aria-label="Project categories"
          className="tabs-row flex justify-between gap-x-2 overflow-x-auto border-b border-line sm:justify-start sm:gap-x-8"
        >
          {categories.map((category, index) => {
            const selected = category.id === active
            return (
              <button
                key={category.id}
                ref={(node) => {
                  tabRefs.current[category.id] = node
                }}
                type="button"
                role="tab"
                id={`projects-tab-${category.id}`}
                aria-selected={selected}
                aria-controls="projects-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => select(category.id)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`relative shrink-0 whitespace-nowrap py-3.5 text-sm font-medium transition-colors sm:text-[15px] ${
                  selected ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                <span className="sm:hidden">{category.short}</span>
                <span className="hidden sm:inline">{category.label}</span>
                <span
                  aria-hidden="true"
                  className={`ml-1.5 hidden font-mono text-[11px] sm:inline ${
                    selected ? 'text-accent' : 'text-muted'
                  }`}
                >
                  {category.projects.length}
                </span>
                {selected && (
                  <motion.span
                    layoutId="projects-tab"
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-accent"
                    transition={{ type: 'spring', stiffness: 520, damping: 42 }}
                  />
                )}
              </button>
            )
          })}
        </div>

        <motion.div
          key={active}
          role="tabpanel"
          id="projects-panel"
          aria-labelledby={`projects-tab-${active}`}
          initial={switched ? { opacity: 0, y: 8 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <ul>
            {current.projects.map((id) => (
              <ProjectRow key={id} project={projects[id]} category={active} />
            ))}
          </ul>
        </motion.div>
      </div>
    </MotionConfig>
  )
}
