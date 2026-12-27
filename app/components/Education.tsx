export default function Education() {
  return (
    <div>
      <h2 className="section-title">Education</h2>
      <ol>
        <li className="grid gap-x-8 gap-y-2 border-b border-line py-7 md:grid-cols-[170px_minmax(0,1fr)]">
          <p className="meta md:pt-1">
            Jan 2026 – May 2027
            <span className="md:hidden"> · </span>
            <span className="md:block">Expected</span>
          </p>
          <div className="flex flex-col gap-3">
            <div>
              <h3 className="text-[1.1875rem] font-semibold leading-snug tracking-tight">
                MSc Artificial Intelligence
              </h3>
              <p className="mt-0.5 text-[15px] font-medium text-accent">University of Salford</p>
            </div>
            <p className="font-mono text-xs leading-relaxed text-ink/80">
              Machine Learning · NLP · Big Data and Distributed Processing · Applied Python for AI
            </p>
            <p className="text-[15px] leading-relaxed text-muted">
              Applied directly across CivisHealth&apos;s tumor and X-ray models, FPG&apos;s
              distributed backend systems, and Blueprint Labs&apos; image detection and agent work.
            </p>
            <p className="text-[15px] leading-relaxed text-muted">
              <strong className="font-semibold text-ink">Research proposal.</strong> Auditable
              clinical LLM agents grounded in PubMed and NICE sources.
            </p>
          </div>
        </li>

        <li className="grid gap-x-8 gap-y-2 border-b border-line py-7 md:grid-cols-[170px_minmax(0,1fr)]">
          <p className="meta md:pt-1">Sep 2018 – Nov 2022</p>
          <div className="flex flex-col gap-3">
            <div>
              <h3 className="text-[1.1875rem] font-semibold leading-snug tracking-tight">
                BSc Computer Science
              </h3>
              <p className="mt-0.5 text-[15px] font-medium text-accent">Bowen University</p>
            </div>
            <p className="text-[15px] leading-relaxed text-muted">
              Vice President, Mobile Software Engineering Club.
            </p>
          </div>
        </li>
      </ol>
    </div>
  )
}
