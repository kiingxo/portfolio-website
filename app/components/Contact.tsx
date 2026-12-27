import { ArrowDownToLine, ArrowUpRight } from 'lucide-react'
import { SITE } from '../lib/site'

const rows = [
  { label: 'Phone', value: SITE.phone, href: SITE.phoneHref, external: false },
  {
    label: 'LinkedIn',
    value: SITE.name,
    href: SITE.linkedin,
    external: true,
  },
  {
    label: 'GitHub',
    value: `github.com/${SITE.githubHandle}`,
    href: SITE.github,
    external: true,
  },
]

export default function Contact() {
  return (
    <div>
      <h2 className="section-title">Contact</h2>

      <a
        href={`mailto:${SITE.email}`}
        className="display mt-8 block break-all text-[1.625rem] leading-tight underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent sm:text-4xl"
      >
        {SITE.email}
      </a>

      <dl className="mt-8 border-t border-line">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-baseline justify-between gap-6 border-b border-line py-4"
          >
            <dt className="meta">{row.label}</dt>
            <dd className="text-[15px]">
              <a
                href={row.href}
                {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-flex items-center gap-1 transition-colors hover:text-accent"
              >
                {row.value}
                {row.external && <ArrowUpRight size={14} aria-hidden="true" />}
              </a>
            </dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
          <dt className="meta">Location</dt>
          <dd className="text-[15px]">{SITE.location}</dd>
        </div>
      </dl>

      <a
        href={SITE.cv}
        download={SITE.cvFilename}
        className="btn btn-primary mt-8 w-full sm:w-auto"
      >
        Download CV
        <ArrowDownToLine size={16} aria-hidden="true" />
      </a>

      <p className="mt-16 font-mono text-[11px] text-muted lg:mt-24">
        © {new Date().getFullYear()} {SITE.name}
      </p>
    </div>
  )
}
