'use client'

import { useState } from 'react'

type Role = {
  title: string
  company: string
  location: string
  period: string
  description: string
  achievements: string[]
}

const experiences: Role[] = [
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
    description:
      'Frontier model evaluation and agentic review on real-world software engineering tasks.',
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

/** On phones a role opens with this many points; the rest sit behind one tap. */
const PHONE_LIMIT = 3

/** "CivisHealth (20+ hospitals): led…" → a lead-in and the rest. */
function splitLead(text: string): [string | null, string] {
  const cuts = [': ', ' — ']
    .map((mark) => ({ at: text.indexOf(mark), size: mark.length }))
    .filter((cut) => cut.at !== -1 && cut.at <= 90)
    .sort((a, b) => a.at - b.at)
  if (!cuts.length) return [null, text]
  const { at, size } = cuts[0]
  return [text.slice(0, at), text.slice(at + size)]
}

function RoleEntry({ role }: { role: Role }) {
  const [expanded, setExpanded] = useState(false)
  const extra = role.achievements.length - PHONE_LIMIT

  return (
    <li className="grid gap-x-8 gap-y-2 border-b border-line py-8 first:pt-7 md:grid-cols-[170px_minmax(0,1fr)]">
      <p className="meta md:pt-1">
        {role.period}
        <span className="md:hidden"> · </span>
        <span className="md:block">{role.location}</span>
      </p>

      <div className="flex flex-col gap-3">
        <div>
          <h3 className="text-[1.1875rem] font-semibold leading-snug tracking-tight">
            {role.title}
          </h3>
          <p className="mt-0.5 text-[15px] font-medium text-accent">{role.company}</p>
        </div>
        <p className="text-[15px] leading-relaxed text-muted">{role.description}</p>

        <ul className="flex flex-col gap-2.5 text-[15px] leading-relaxed text-ink/90">
          {role.achievements.map((achievement, index) => {
            const [lead, rest] = splitLead(achievement)
            return (
              <li
                key={achievement}
                className={index >= PHONE_LIMIT && !expanded ? 'hidden md:block' : undefined}
              >
                {lead && <strong className="font-semibold text-ink">{lead}. </strong>}
                {lead ? rest.charAt(0).toUpperCase() + rest.slice(1) : rest}
              </li>
            )
          })}
        </ul>

        {extra > 0 && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="-my-1 self-start py-2 font-mono text-xs text-accent md:hidden"
          >
            {expanded ? 'Show less' : `Show ${extra} more`}
          </button>
        )}
      </div>
    </li>
  )
}

export default function Experience() {
  return (
    <div>
      <h2 className="section-title">Experience</h2>
      <ol>
        {experiences.map((role) => (
          <RoleEntry key={role.company + role.period} role={role} />
        ))}
      </ol>
    </div>
  )
}
