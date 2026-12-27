import { ArrowDownToLine, ArrowUpRight } from 'lucide-react'
import { SITE } from '../lib/site'
import GitHubContributions from './GitHubContributions'

// How he works, not where: the domain numbers live in Experience and Projects.
const strengths = [
  { title: 'End to end', text: 'Web, backend, mobile and AI, from design to deployment.' },
  { title: 'Team lead', text: 'Led a team of about six engineers.' },
  { title: 'Production on-call', text: 'On-call for live systems at 99.9% uptime.' },
  { title: 'AI with guardrails', text: 'LLM reasoning checked by deterministic code.' },
]

// A two-line brief under the heatmap; the Education section has the detail.
const education = [
  {
    degree: 'MSc Artificial Intelligence',
    school: 'University of Salford',
    shortSchool: 'Salford',
    years: '2026–27',
  },
  {
    degree: 'BSc Computer Science',
    school: 'Bowen University',
    shortSchool: 'Bowen',
    years: '2018–22',
  },
]

export default function Home() {
  return (
    <div className="flex flex-col gap-12 lg:gap-14">
      <header className="flex flex-col gap-5 sm:gap-6">
        <p className="eyebrow">
          {SITE.role} · {SITE.location}
        </p>
        <h1 className="display text-[2.875rem] leading-none sm:text-6xl lg:text-[4.75rem]">
          {SITE.name}
        </h1>
        <p className="max-w-[38rem] text-[1.0625rem] leading-relaxed text-ink/85 sm:text-xl sm:leading-relaxed">
          Five years building complex production systems across web apps, backend, mobile and AI.
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-4">
          <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto">
            <a href={SITE.cv} download={SITE.cvFilename} className="btn btn-primary">
              Download CV
              <ArrowDownToLine size={16} aria-hidden="true" />
            </a>
            <a href={`mailto:${SITE.email}`} className="btn btn-secondary">
              Email me
            </a>
          </div>
          <div className="hidden items-center gap-5 font-mono text-xs text-muted sm:flex">
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-accent"
            >
              GitHub
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-accent"
            >
              LinkedIn
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-5">
        <GitHubContributions />

        <dl className="grid gap-x-6 gap-y-1 font-mono text-[11px] leading-relaxed text-muted sm:grid-cols-[auto_minmax(0,1fr)] sm:text-xs">
          <dt className="eyebrow pt-px">Education</dt>
          {education.map((item) => (
            <dd key={item.degree} className="sm:col-start-2">
              <span className="text-ink">{item.degree}</span>
              {' · '}
              <span className="sm:hidden">{item.shortSchool}</span>
              <span className="hidden sm:inline">{item.school}</span>
              {' · '}
              <span className="whitespace-nowrap">{item.years}</span>
            </dd>
          ))}
        </dl>
      </div>

      <dl className="grid border-t border-ink sm:grid-cols-2">
        {strengths.map((item, index) => (
          <div
            key={item.title}
            className={`flex flex-col gap-1 border-b border-line py-4 sm:py-5 ${
              index % 2 ? 'sm:border-l sm:pl-6' : 'sm:pr-6'
            }`}
          >
            <dt className="display text-xl leading-snug sm:text-[1.375rem]">{item.title}</dt>
            <dd className="text-[15px] leading-relaxed text-muted">{item.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
